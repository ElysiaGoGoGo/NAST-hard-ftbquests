ServerEvents.recipes(event=>{
event.remove({output:'molecularmanipulator:star_computation_engine_core'})
event.remove({output:'molecularmanipulator:molecular_manipulator'})
event.remove({output:'molecularmanipulator:star_sea_calculation_mainframe'})
event.custom({
  "type": "molecularmanipulator:matter_fabrication",
  "ingredients": [
    {
      "ingredient": {
        "item": "molecularmanipulator:star_computation_engine_casing"
      },
      "count": 1600
    },
    {
      "ingredient": {
        "item": "molecularmanipulator:star_marrow_alloy_ingot"
      },
      "count": 800
    },
    {
      "ingredient": {
        "item": "molecularmanipulator:star_marrow_crystal"
      },
      "count": 400
    },
    {
      "ingredient": {
        "item": "molecularmanipulator:star_chart_processor"
      },
      "count": 400
    },
       {
      "ingredient": {
        "item": "ae2:energy_acceptor"
      },
      "count": 400
    }
  ],
  "results": [
    {
      "id": "molecularmanipulator:star_computation_engine_core",
      "count": 1
    }
  ],
  "processing_time": 400,
  "ae_per_tick": 1024000,
  "requires_research": false,
  "fluid_input": {
    "id": "advanced_ae:quantum_infusion_source",
    "amount": 80000
  }
}
)
//
event.custom({
  "type": "molecularmanipulator:matter_fabrication",
  "ingredients": [
    {
      "ingredient": {
        "item": "extendedae:ex_pattern_provider"
      },
      "count": 4000
    },
    {
      "ingredient": {
        "item": "extendedae:concurrent_processor"
      },
      "count": 4000
    },
    {
      "ingredient": {
        "item": "extendedae:ex_molecular_assembler"
      },
      "count": 1000
    }
  ],
  "results": [
    {
      "id": 'molecularmanipulator:molecular_manipulator',
      "count": 1
    }
  ],
  "processing_time": 400,
  "ae_per_tick": 1024000,
  "requires_research": true,
  "fluid_input": {
    "id": "minecraft:water",
    "amount": 40000
  }
}
).id("molecularmanipulator:molecular_manipulator")
//
event.custom({
  "type": "molecularmanipulator:matter_fabrication",
  "ingredients": [
    {
      "ingredient": {
        "item": "minecraft:quartz_block"
      },
      "count": 40000
    },
    {
      "ingredient": {
        "item": "ae2:fluix_crystal"
      },
      "count": 4000
    },
    {
      "ingredient": {
        "item": "ae2:engineering_processor"
      },
      "count": 4000
    },
       {
      "ingredient": {
        "item": "molecularmanipulator:star_chart_processor"
      },
      "count": 1000
    }
  ],
  "results": [
    {
      "id": 'molecularmanipulator:star_sea_calculation_mainframe',
      "count": 1
    }
  ],
  "processing_time": 400,
  "ae_per_tick": 1024000,
  "requires_research": false,
  "fluid_input": {
    "id": "minecraft:water",
    "amount": 40000
  }
}
)
})