gdjs.Dungeon_95SkillsCode = {};
gdjs.Dungeon_95SkillsCode.localVariables = [];
gdjs.Dungeon_95SkillsCode.idToCallbackMap = new Map();
gdjs.Dungeon_95SkillsCode.GDBG_9595SkillsObjects1= [];
gdjs.Dungeon_95SkillsCode.GDBG_9595SkillsObjects2= [];
gdjs.Dungeon_95SkillsCode.GDPanel_9595SkillObjects1= [];
gdjs.Dungeon_95SkillsCode.GDPanel_9595SkillObjects2= [];
gdjs.Dungeon_95SkillsCode.GDLabel_9595HTMLObjects1= [];
gdjs.Dungeon_95SkillsCode.GDLabel_9595HTMLObjects2= [];
gdjs.Dungeon_95SkillsCode.GDSkill_9595TitileObjects1= [];
gdjs.Dungeon_95SkillsCode.GDSkill_9595TitileObjects2= [];
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595Fill2Objects1= [];
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595Fill2Objects2= [];
gdjs.Dungeon_95SkillsCode.GDLabel_9595PythonObjects1= [];
gdjs.Dungeon_95SkillsCode.GDLabel_9595PythonObjects2= [];
gdjs.Dungeon_95SkillsCode.GDLabel_9595SQLObjects1= [];
gdjs.Dungeon_95SkillsCode.GDLabel_9595SQLObjects2= [];
gdjs.Dungeon_95SkillsCode.GDGDevolopmentObjects1= [];
gdjs.Dungeon_95SkillsCode.GDGDevolopmentObjects2= [];
gdjs.Dungeon_95SkillsCode.GDReact_9595JsObjects1= [];
gdjs.Dungeon_95SkillsCode.GDReact_9595JsObjects2= [];
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595EmptyObjects1= [];
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595EmptyObjects2= [];
gdjs.Dungeon_95SkillsCode.GDBodyTextObjects1= [];
gdjs.Dungeon_95SkillsCode.GDBodyTextObjects2= [];
gdjs.Dungeon_95SkillsCode.GDBackButtonObjects1= [];
gdjs.Dungeon_95SkillsCode.GDBackButtonObjects2= [];


gdjs.Dungeon_95SkillsCode.mapOfGDgdjs_9546Dungeon_959595SkillsCode_9546GDBackButtonObjects1Objects = Hashtable.newFrom({"BackButton": gdjs.Dungeon_95SkillsCode.GDBackButtonObjects1});
gdjs.Dungeon_95SkillsCode.eventsList0 = function(runtimeScene) {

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

gdjs.copyArray(runtimeScene.getObjects("BackButton"), gdjs.Dungeon_95SkillsCode.GDBackButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Dungeon_95SkillsCode.mapOfGDgdjs_9546Dungeon_959595SkillsCode_9546GDBackButtonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Dungeon_95SkillsCode.GDBackButtonObjects1 */
{for(var i = 0, len = gdjs.Dungeon_95SkillsCode.GDBackButtonObjects1.length ;i < len;++i) {
    gdjs.Dungeon_95SkillsCode.GDBackButtonObjects1[i].setColor("248;231;28");
}
}
}

}


};

gdjs.Dungeon_95SkillsCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Dungeon_95SkillsCode.GDBG_9595SkillsObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBG_9595SkillsObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDPanel_9595SkillObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDPanel_9595SkillObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595HTMLObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595HTMLObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDSkill_9595TitileObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDSkill_9595TitileObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595Fill2Objects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595Fill2Objects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595PythonObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595PythonObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595SQLObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595SQLObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDGDevolopmentObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDGDevolopmentObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDReact_9595JsObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDReact_9595JsObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595EmptyObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595EmptyObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDBodyTextObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBodyTextObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDBackButtonObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBackButtonObjects2.length = 0;

gdjs.Dungeon_95SkillsCode.eventsList0(runtimeScene);
gdjs.Dungeon_95SkillsCode.GDBG_9595SkillsObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBG_9595SkillsObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDPanel_9595SkillObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDPanel_9595SkillObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595HTMLObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595HTMLObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDSkill_9595TitileObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDSkill_9595TitileObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595Fill2Objects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595Fill2Objects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595PythonObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595PythonObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595SQLObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDLabel_9595SQLObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDGDevolopmentObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDGDevolopmentObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDReact_9595JsObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDReact_9595JsObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595EmptyObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBar_9595HTML_9595EmptyObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDBodyTextObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBodyTextObjects2.length = 0;
gdjs.Dungeon_95SkillsCode.GDBackButtonObjects1.length = 0;
gdjs.Dungeon_95SkillsCode.GDBackButtonObjects2.length = 0;


return;

}

gdjs['Dungeon_95SkillsCode'] = gdjs.Dungeon_95SkillsCode;
