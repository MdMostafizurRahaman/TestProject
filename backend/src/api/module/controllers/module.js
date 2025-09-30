'use strict';

/**
 * module controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::module.module', ({ strapi }) => ({
  async find(ctx) {
    const entity = await strapi.entityService.findMany('api::module.module', {
      ...ctx.query,
      populate: {
        course: true,
        lessons: true
      }
    });
    
    return entity;
  },
  
  async findOne(ctx) {
    const { id } = ctx.params;
    
    const entity = await strapi.entityService.findOne('api::module.module', id, {
      populate: {
        course: true,
        lessons: true
      }
    });
    
    return entity;
  }
}));