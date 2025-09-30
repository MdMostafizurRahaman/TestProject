'use strict';

/**
 * lesson controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::lesson.lesson', ({ strapi }) => ({
  async find(ctx) {
    const entity = await strapi.entityService.findMany('api::lesson.lesson', {
      ...ctx.query,
      populate: {
        module: {
          populate: {
            course: true
          }
        }
      }
    });
    
    return entity;
  },
  
  async findOne(ctx) {
    const { id } = ctx.params;
    
    const entity = await strapi.entityService.findOne('api::lesson.lesson', id, {
      populate: {
        module: {
          populate: {
            course: true
          }
        }
      }
    });
    
    return entity;
  }
}));