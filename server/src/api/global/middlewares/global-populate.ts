/**
 * `global-populate` middleware
 */

import type { Core } from '@strapi/strapi';

const populate = {
  banner : {
    populate : {
      link : true
    }
  },
  
  header :{
    populate : {
      logo : {
        populate : {
          image : {
            fields: ["url"]
          }
        }
      } , 
      
      navItems : true,
      cta : true
    }
  } ,
  
  footer : {
    populate : {
      logo : {
        populate : {
          image: {
            fields : ["url"]
          }
        }
      },
      navItems : true,
      socialLinks : {
        populate : {
          image : {
            fields : ["url"]
          }
        }
      }
    }
  }
}

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    // console.log(ctx.query)
    console.dir(ctx.query , {depth: null})
    ctx.query.populate = populate
    strapi.log.info('In global-populate middleware.');

    await next();
  };
};
