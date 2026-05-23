gdjs.Dungeon_95ContactCode = {};
gdjs.Dungeon_95ContactCode.localVariables = [];
gdjs.Dungeon_95ContactCode.idToCallbackMap = new Map();
gdjs.Dungeon_95ContactCode.GDBodyTextObjects1= [];
gdjs.Dungeon_95ContactCode.GDBodyTextObjects2= [];
gdjs.Dungeon_95ContactCode.GDBackButtonObjects1= [];
gdjs.Dungeon_95ContactCode.GDBackButtonObjects2= [];
gdjs.Dungeon_95ContactCode.GDLogo_9595ContactObjects1= [];
gdjs.Dungeon_95ContactCode.GDLogo_9595ContactObjects2= [];
gdjs.Dungeon_95ContactCode.GDBG_9595ContactObjects1= [];
gdjs.Dungeon_95ContactCode.GDBG_9595ContactObjects2= [];
gdjs.Dungeon_95ContactCode.GDPanel_9595ContectObjects1= [];
gdjs.Dungeon_95ContactCode.GDPanel_9595ContectObjects2= [];
gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1= [];
gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects2= [];
gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects1= [];
gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects2= [];


gdjs.Dungeon_95ContactCode.mapOfGDgdjs_9546Dungeon_959595ContactCode_9546GDBack_95959595buttonObjects1Objects = Hashtable.newFrom({"Back_button": gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1});
gdjs.Dungeon_95ContactCode.mapOfGDgdjs_9546Dungeon_959595ContactCode_9546GDBack_95959595buttonObjects1Objects = Hashtable.newFrom({"Back_button": gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1});
gdjs.Dungeon_95ContactCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Back_button"), gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Dungeon_95ContactCode.mapOfGDgdjs_9546Dungeon_959595ContactCode_9546GDBack_95959595buttonObjects1Objects, runtimeScene, true, true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Back_button2"), gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects1);
{for(var i = 0, len = gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects1.length ;i < len;++i) {
    gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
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


{

gdjs.copyArray(runtimeScene.getObjects("Back_button"), gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Dungeon_95ContactCode.mapOfGDgdjs_9546Dungeon_959595ContactCode_9546GDBack_95959595buttonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1 */
{for(var i = 0, len = gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1.length ;i < len;++i) {
    gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Dungeon_95ContactCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Dungeon_95ContactCode.GDBodyTextObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBodyTextObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDBackButtonObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBackButtonObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDLogo_9595ContactObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDLogo_9595ContactObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDBG_9595ContactObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBG_9595ContactObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDPanel_9595ContectObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDPanel_9595ContectObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects2.length = 0;

gdjs.Dungeon_95ContactCode.eventsList0(runtimeScene);
gdjs.Dungeon_95ContactCode.GDBodyTextObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBodyTextObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDBackButtonObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBackButtonObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDLogo_9595ContactObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDLogo_9595ContactObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDBG_9595ContactObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBG_9595ContactObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDPanel_9595ContectObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDPanel_9595ContectObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBack_9595buttonObjects2.length = 0;
gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects1.length = 0;
gdjs.Dungeon_95ContactCode.GDBack_9595button2Objects2.length = 0;


return;

}

gdjs['Dungeon_95ContactCode'] = gdjs.Dungeon_95ContactCode;
