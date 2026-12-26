
ItemEvents.modifyTooltips(event=>{

    event.add('gt_deco_materials:space_drone_mk1',[
        Text.gray('现在它不是太空无人机了!')
    ])
})
ClientEvents.tick(event=>{

    //event.getLevel().getBlockState(new BlockPos(1,1,1));
})