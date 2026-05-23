gdjs.Dungeon_95AboutMeCode = {};
gdjs.Dungeon_95AboutMeCode.localVariables = [];
gdjs.Dungeon_95AboutMeCode.idToCallbackMap = new Map();
gdjs.Dungeon_95AboutMeCode.GDBG_9595AboutMeObjects1= [];
gdjs.Dungeon_95AboutMeCode.GDBG_9595AboutMeObjects2= [];
gdjs.Dungeon_95AboutMeCode.GDNewSpriteObjects1= [];
gdjs.Dungeon_95AboutMeCode.GDNewSpriteObjects2= [];
gdjs.Dungeon_95AboutMeCode.GDText_9595AboutMeObjects1= [];
gdjs.Dungeon_95AboutMeCode.GDText_9595AboutMeObjects2= [];
gdjs.Dungeon_95AboutMeCode.GD_9595Btn_9595BackObjects1= [];
gdjs.Dungeon_95AboutMeCode.GD_9595Btn_9595BackObjects2= [];
gdjs.Dungeon_95AboutMeCode.GDLabel_9595BackObjects1= [];
gdjs.Dungeon_95AboutMeCode.GDLabel_9595BackObjects2= [];


gdjs.Dungeon_95AboutMeCode.mapOfGDgdjs_9546Dungeon_959595AboutMeCode_9546GD_95959595Btn_95959595BackObjects1Objects = Hashtable.newFrom({"_Btn_Back": gdjs.Dungeon_95AboutMeCode.GD_9595Btn_9595BackObjects1});
gdjs.Dungeon_95AboutMeCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("_Btn_Back"), gdjs.Dungeon_95AboutMeCode.GD_9595Btn_9595BackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Dungeon_95AboutMeCode.mapOfGDgdjs_9546Dungeon_959595AboutMeCode_9546GD_95959595Btn_95959595BackObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "WorldMap", false);
}
}

}


};

gdjs.Dungeon_95AboutMeCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Dungeon_95AboutMeCode.GDBG_9595AboutMeObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GDBG_9595AboutMeObjects2.length = 0;
gdjs.Dungeon_95AboutMeCode.GDNewSpriteObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GDNewSpriteObjects2.length = 0;
gdjs.Dungeon_95AboutMeCode.GDText_9595AboutMeObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GDText_9595AboutMeObjects2.length = 0;
gdjs.Dungeon_95AboutMeCode.GD_9595Btn_9595BackObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GD_9595Btn_9595BackObjects2.length = 0;
gdjs.Dungeon_95AboutMeCode.GDLabel_9595BackObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GDLabel_9595BackObjects2.length = 0;

gdjs.Dungeon_95AboutMeCode.eventsList0(runtimeScene);
gdjs.Dungeon_95AboutMeCode.GDBG_9595AboutMeObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GDBG_9595AboutMeObjects2.length = 0;
gdjs.Dungeon_95AboutMeCode.GDNewSpriteObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GDNewSpriteObjects2.length = 0;
gdjs.Dungeon_95AboutMeCode.GDText_9595AboutMeObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GDText_9595AboutMeObjects2.length = 0;
gdjs.Dungeon_95AboutMeCode.GD_9595Btn_9595BackObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GD_9595Btn_9595BackObjects2.length = 0;
gdjs.Dungeon_95AboutMeCode.GDLabel_9595BackObjects1.length = 0;
gdjs.Dungeon_95AboutMeCode.GDLabel_9595BackObjects2.length = 0;


return;

}

gdjs['Dungeon_95AboutMeCode'] = gdjs.Dungeon_95AboutMeCode;
