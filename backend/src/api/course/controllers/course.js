'use strict';

/**
 * course controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::course.course', ({ strapi }) => ({
  // Custom controller methods can be added here
  
  async find(ctx) {
    // Add custom logic for filtering courses
    const { query } = ctx;
    
    // Handle search query
    if (query.search) {
      query.$or = [
        { title: { $containsi: query.search } },
        { description: { $containsi: query.search } },
        { tags: { $containsi: query.search } }
      ];
      delete query.search;
    }
    
    // Handle category filter
    if (query.category && query.category !== 'all') {
      query.category = query.category;
    } else {
      delete query.category;
    }
    
    // Handle level filter
    if (query.level && query.level !== 'all') {
      query.level = query.level;
    } else {
      delete query.level;
    }
    
    const entity = await strapi.entityService.findMany('api::course.course', {
      ...query,
      populate: {
        instructor: true,
        modules: {
          populate: {
            lessons: true
          }
        }
      }
    });
    
    return entity;
  },
  
  async findOne(ctx) {
    const { id } = ctx.params;
    
    const entity = await strapi.entityService.findOne('api::course.course', id, {
      populate: {
        instructor: true,
        modules: {
          populate: {
            lessons: true
          }
        }
      }
    });
    
    return entity;
  }
}));