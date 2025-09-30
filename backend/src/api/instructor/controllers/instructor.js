'use strict';

/**
 * instructor controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::instructor.instructor', ({ strapi }) => ({
  async find(ctx) {
    const entity = await strapi.entityService.findMany('api::instructor.instructor', {
      ...ctx.query,
      populate: {
        courses: true
      }
    });
    
    return entity;
  },
  
  async findOne(ctx) {
    const { id } = ctx.params;
    
    const entity = await strapi.entityService.findOne('api::instructor.instructor', id, {
      populate: {
        courses: {
          populate: {
            modules: true
          }
        }
      }
    });
    
    return entity;
  }
}));