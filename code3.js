gdjs.Dungeon_95ProjectsCode = {};
gdjs.Dungeon_95ProjectsCode.localVariables = [];
gdjs.Dungeon_95ProjectsCode.idToCallbackMap = new Map();
gdjs.Dungeon_95ProjectsCode.GDBodyTextObjects1= [];
gdjs.Dungeon_95ProjectsCode.GDBodyTextObjects2= [];
gdjs.Dungeon_95ProjectsCode.GDBackButtonObjects1= [];
gdjs.Dungeon_95ProjectsCode.GDBackButtonObjects2= [];
gdjs.Dungeon_95ProjectsCode.GDSkill_9595TitileObjects1= [];
gdjs.Dungeon_95ProjectsCode.GDSkill_9595TitileObjects2= [];
gdjs.Dungeon_95ProjectsCode.GDBG_9595SkillsObjects1= [];
gdjs.Dungeon_95ProjectsCode.GDBG_9595SkillsObjects2= [];
gdjs.Dungeon_95ProjectsCode.GDPanel_9595SkillObjects1= [];
gdjs.Dungeon_95ProjectsCode.GDPanel_9595SkillObjects2= [];
gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1= [];
gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects2= [];
gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects1= [];
gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects2= [];


gdjs.Dungeon_95ProjectsCode.mapOfGDgdjs_9546Dungeon_959595ProjectsCode_9546GDBack_95959595buttonObjects1Objects = Hashtable.newFrom({"Back_button": gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1});
gdjs.Dungeon_95ProjectsCode.mapOfGDgdjs_9546Dungeon_959595ProjectsCode_9546GDBack_95959595buttonObjects1Objects = Hashtable.newFrom({"Back_button": gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1});
gdjs.Dungeon_95ProjectsCode.eventsList0 = function(runtimeScene) {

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

gdjs.copyArray(runtimeScene.getObjects("Back_button"), gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Dungeon_95ProjectsCode.mapOfGDgdjs_9546Dungeon_959595ProjectsCode_9546GDBack_95959595buttonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1 */
{for(var i = 0, len = gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1.length ;i < len;++i) {
    gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1[i].getBehavior("Animation").setAnimationIndex(1);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back_button"), gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Dungeon_95ProjectsCode.mapOfGDgdjs_9546Dungeon_959595ProjectsCode_9546GDBack_95959595buttonObjects1Objects, runtimeScene, true, true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Back_button2"), gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects1);
{for(var i = 0, len = gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects1.length ;i < len;++i) {
    gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects1[i].getBehavior("Animation").setAnimationIndex(0);
}
}
}

}


};

gdjs.Dungeon_95ProjectsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Dungeon_95ProjectsCode.GDBodyTextObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBodyTextObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBackButtonObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBackButtonObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDSkill_9595TitileObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDSkill_9595TitileObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBG_9595SkillsObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBG_9595SkillsObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDPanel_9595SkillObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDPanel_9595SkillObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects2.length = 0;

gdjs.Dungeon_95ProjectsCode.eventsList0(runtimeScene);
gdjs.Dungeon_95ProjectsCode.GDBodyTextObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBodyTextObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBackButtonObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBackButtonObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDSkill_9595TitileObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDSkill_9595TitileObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBG_9595SkillsObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBG_9595SkillsObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDPanel_9595SkillObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDPanel_9595SkillObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBack_9595buttonObjects2.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects1.length = 0;
gdjs.Dungeon_95ProjectsCode.GDBack_9595button2Objects2.length = 0;


return;

}

gdjs['Dungeon_95ProjectsCode'] = gdjs.Dungeon_95ProjectsCode;
