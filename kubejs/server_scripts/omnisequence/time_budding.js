/*
ServerEvents.afterRecipes(event=>{

 event.remove({id:"jdte:jei/gel_generator/f27d719e"})
 event.remove({id:"jdte:jei/gel_generator/cf529a99"})
 
 
event.forEachRecipe({output:'justdirethings:time_crystal_budding_block'},consumer=>{

//TODO
    
})
})
*/
ServerEvents.recipes(event => {
    // 紫水晶母岩 → 时间水晶母岩
    event.remove({ id: 'justdirethings:budding_time_amethyst' })

    // 时间水晶块 → 时间水晶母岩
    event.remove({ id: 'justdirethings:budding_time_timeblock' })


event.custom({
  "type": "molecularmanipulator:matter_fabrication",
  "ingredients": [
    {
      "ingredient": {
        "item": 'minecraft:budding_amethyst'
      },
      "count": 1
    },
    {
      "ingredient": {
        "item": "justdirethings:gooblock_tier3"
      },
      "count": 20
    }
  ],
  "results": [
    {
      "id": 'justdirethings:time_crystal_budding_block',
      "count": 1
    }
  ],
  "processing_time": 400,
  "ae_per_tick": 1024000,
  "requires_research": true,
  "fluid_input": {
    "id": "justdirethings:polymorphic_fluid_source",
    "amount": 80000
  }
}
).id('kubejs:114514')

event.custom({
  "type": "molecularmanipulator:matter_fabrication",
    "catalysts":[
    {
      "ingredient": {
        "item": "justdirethings:time_crystal_budding_block"
      },
      "count": 1
    },
    

    ],
  "ingredients": [
    {
      "ingredient": {
        "item": "minecraft:amethyst_shard"
      },
      "count": 80
    },
    {
      "ingredient": {
        "item": "minecraft:echo_shard"
      },
      "count": 8
    },
     {
      "ingredient": {
        "item": "minecraft:grass_block"
      },
      "count": 1
    },
     {
      "ingredient": {
        "item": "minecraft:netherrack"
      },
      "count": 1
    },
     {
      "ingredient": {
        "item": "minecraft:end_stone"
      },
      "count": 1
    }



  ],
  "results": [
    {
      "id": 'justdirethings:time_crystal',
      "count": 16
    }
  ],
  "processing_time": 10,
  "ae_per_tick": 512000,
  "requires_research": true,
  "fluid_input": {
    "id": "minecraft:water",
    "amount": 16000
  }
}
).id('kubejs:time_crystal')


event.custom({
  "type": "molecularmanipulator:matter_research",
  "title": "时间之呼唤",
   
  "ingredients": [
    {
      "ingredient": {
        "item": "justdirethings:ferricore_block"
      },
      "count": 32
    }
  ],
  "duration": 120,
  "ae_per_tick": 1024,
  "required_mods": [
    
  ],
  "sort_order": 30,
  "stage": 1,
  "neoforge:conditions": [
   
  ]
}
).id('kubejs:time_1')



event.custom({
  "type": "molecularmanipulator:matter_research",
  "title": "research.kubejs.time_budding",
  "prerequisites": [
    "kubejs:time_1"
  ],
  "ingredients": [
    {
      "ingredient": {
        "item": "justdirethings:blazegold_block"
      },
      "count": 16
    },
  ],
  "duration": 120,
  "ae_per_tick": 1024,
  "unlocks": [
    "kubejs:114514"
  ],
  "required_mods": [
    
  ],
  "sort_order": 30,
  "stage": 2,
  "neoforge:conditions": [
   
  ]
}
).id("kubejs:time_2")


event.custom({
  "type": "molecularmanipulator:matter_research",
  "title": "时间之凝聚",
  "prerequisites": [
    "kubejs:time_2"
  ],
  "ingredients": [
    {
      "ingredient": {
        "item": "justdirethings:celestigem_block"
      },
      "count": 16
    }
  ],
  "duration": 120,
  "ae_per_tick": 1024,
  "unlocks": [
    "kubejs:time_crystal"
  ],
  "required_mods": [
    
  ],
  "sort_order": 30,
  "stage": 3,
  "neoforge:conditions": [
   
  ]
}
).id("kubejs_time3")




})