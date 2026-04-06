import type { Core } from '@strapi/strapi';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse';

async function setPublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
    populate: ['permissions'],
  });

  if (!publicRole) {
    strapi.log.warn('Public role not found, skipping permission setup.');
    return;
  }

  const permissionsToGrant = [
    'api::article.article.find',
    'api::article.article.findOne',
    'api::category.category.find',
    'api::category.category.findOne',
    'api::testimonial.testimonial.find',
    'api::testimonial.testimonial.findOne',
  ];

  for (const action of permissionsToGrant) {
    const existingPermission = await strapi.db.query('plugin::users-permissions.permission').findOne({
      where: {
        role: publicRole.id,
        action,
      },
    });

    if (!existingPermission) {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: {
          action,
          role: publicRole.id,
        },
      });
      strapi.log.info(`Granted ${action} permission to public role`);
    }
  }
}

async function seedData(strapi: Core.Strapi) {
  const categories = await strapi.db.query('api::category.category').count();
  if (categories === 0) {
    const category = await strapi.db.query('api::category.category').create({
      data: {
        name: "News and Updates",
        slug: "news-and-updates"
      }
    });
    
    await strapi.db.query('api::article.article').create({
      data: {
        title: "Welcome to Orchid Garden Blooms",
        slug: "welcome-to-orchid-garden-blooms",
        excerpt: "We are excited to launch our new website powered by Strapi CMS!",
        content: "We are excited to launch our new website. \n\n Stay tuned for more updates.",
        publishedAt: new Date().toISOString(),
        category: category.id
      }
    });
    strapi.log.info('Seeded mock data');
  }

  // Seed Testimonials from CSV if table is empty
  const testimonialCount = await strapi.db.query('api::testimonial.testimonial').count();
  if (testimonialCount === 0) {
    strapi.log.info('Seeding testimonials from legacy CSV...');
    // Path resolvable from /cms to the root of the project
    const csvPath = path.join(process.cwd(), '../testimonials.csv');
    
    if (fs.existsSync(csvPath)) {
      const fileContent = fs.readFileSync(csvPath, 'utf8');
      
      const records: any[] = await new Promise((resolve, reject) => {
        parse(fileContent, {
          columns: true,
          skip_empty_lines: true
        }, (err, data) => {
          if (err) reject(err);
          else resolve(data);
        });
      });

      let insertedCount = 0;
      for (const record of records) {
        if (record.Name && record.Remarks) {
          await strapi.db.query('api::testimonial.testimonial').create({
            data: {
              name: record.Name,
              role: record.Role || null,
              institution: record.Institution || null,
              remarks: record.Remarks,
              publishedAt: new Date().toISOString()
            }
          });
          insertedCount++;
        }
      }
      strapi.log.info(`Imported ${insertedCount} testimonials from CSV.`);
    } else {
      strapi.log.warn(`Could not find testimonials.csv at: ${csvPath}`);
    }
  }
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await setPublicPermissions(strapi);
    await seedData(strapi);
  },
};

