gdjs.WorldMapCode = {};
gdjs.WorldMapCode.localVariables = [];
gdjs.WorldMapCode.idToCallbackMap = new Map();
gdjs.WorldMapCode.GDPlayerObjects1= [];
gdjs.WorldMapCode.GDPlayerObjects2= [];
gdjs.WorldMapCode.GDDungeon_95951Objects1= [];
gdjs.WorldMapCode.GDDungeon_95951Objects2= [];
gdjs.WorldMapCode.GDDungeon_95952Objects1= [];
gdjs.WorldMapCode.GDDungeon_95952Objects2= [];
gdjs.WorldMapCode.GDDungeon_95953Objects1= [];
gdjs.WorldMapCode.GDDungeon_95953Objects2= [];
gdjs.WorldMapCode.GDDungeon_95954Objects1= [];
gdjs.WorldMapCode.GDDungeon_95954Objects2= [];
gdjs.WorldMapCode.GDWorldMapObjects1= [];
gdjs.WorldMapCode.GDWorldMapObjects2= [];
gdjs.WorldMapCode.GDFlatLightJoystickObjects1= [];
gdjs.WorldMapCode.GDFlatLightJoystickObjects2= [];
gdjs.WorldMapCode.GDPromptTextObjects1= [];
gdjs.WorldMapCode.GDPromptTextObjects2= [];


gdjs.WorldMapCode.eventsList0 = function(runtimeScene) {

};gdjs.WorldMapCode.eventsList1 = function(runtimeScene) {

};gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.WorldMapCode.GDPlayerObjects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595951Objects1Objects = Hashtable.newFrom({"Dungeon_1": gdjs.WorldMapCode.GDDungeon_95951Objects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.WorldMapCode.GDPlayerObjects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595952Objects1Objects = Hashtable.newFrom({"Dungeon_2": gdjs.WorldMapCode.GDDungeon_95952Objects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.WorldMapCode.GDPlayerObjects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595953Objects1Objects = Hashtable.newFrom({"Dungeon_3": gdjs.WorldMapCode.GDDungeon_95953Objects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.WorldMapCode.GDPlayerObjects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595954Objects1Objects = Hashtable.newFrom({"Dungeon_4": gdjs.WorldMapCode.GDDungeon_95954Objects1});
gdjs.WorldMapCode.eventsList2 = function(runtimeScene) {

};gdjs.WorldMapCode.eventsList3 = function(runtimeScene) {

};gdjs.WorldMapCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
}

}


};gdjs.WorldMapCode.eventsList5 = function(runtimeScene) {

};gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.WorldMapCode.GDPlayerObjects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595951Objects1Objects = Hashtable.newFrom({"Dungeon_1": gdjs.WorldMapCode.GDDungeon_95951Objects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.WorldMapCode.GDPlayerObjects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595952Objects1Objects = Hashtable.newFrom({"Dungeon_2": gdjs.WorldMapCode.GDDungeon_95952Objects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.WorldMapCode.GDPlayerObjects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595953Objects1Objects = Hashtable.newFrom({"Dungeon_3": gdjs.WorldMapCode.GDDungeon_95953Objects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.WorldMapCode.GDPlayerObjects1});
gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595954Objects1Objects = Hashtable.newFrom({"Dungeon_4": gdjs.WorldMapCode.GDDungeon_95954Objects1});
gdjs.WorldMapCode.eventsList6 = function(runtimeScene) {

};gdjs.WorldMapCode.eventsList7 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
}

}


{


gdjs.WorldMapCode.eventsList0(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMovementAngleAround(90, 45) ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.WorldMapCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Walk_Down");
}
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationSpeedScale(10);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMovementAngleAround(270, 45) ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.WorldMapCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Walk_Up");
}
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationSpeedScale(10);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMovementAngleAround(180, 45) ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.WorldMapCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Walk_Left");
}
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationSpeedScale(10);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMoving() ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMovementAngleAround(0, 45) ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.WorldMapCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Walk_Right");
}
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationSpeedScale(10);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDPlayerObjects1[k] = gdjs.WorldMapCode.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.WorldMapCode.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName(" Idle_Down ");
}
}
}

}


{


gdjs.WorldMapCode.eventsList1(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Dungeon_1"), gdjs.WorldMapCode.GDDungeon_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects, gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595951Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PromptText"), gdjs.WorldMapCode.GDPromptTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].getBehavior("Text").setText("ENTER: About Me");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Dungeon_2"), gdjs.WorldMapCode.GDDungeon_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects, gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595952Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PromptText"), gdjs.WorldMapCode.GDPromptTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(2);
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].getBehavior("Text").setText("ENTER: Skill");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Dungeon_3"), gdjs.WorldMapCode.GDDungeon_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects, gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595953Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PromptText"), gdjs.WorldMapCode.GDPromptTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(3);
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].getBehavior("Text").setText("ENTER: Project");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Dungeon_4"), gdjs.WorldMapCode.GDDungeon_95954Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects, gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595954Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PromptText"), gdjs.WorldMapCode.GDPromptTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(4);
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].getBehavior("Text").setText("ENTER: Contact");
}
}
}

}


{


gdjs.WorldMapCode.eventsList2(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12406556);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Dungeon_AboutMe", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12408324);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 2);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Dungeon_Skills", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12409468);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 3);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Dungeon_Projects", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Return");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 4);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12410876);
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Dungeon_Contact", false);
}
}

}


{


gdjs.WorldMapCode.eventsList3(runtimeScene);
}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.WorldMapCode.GDPlayerObjects1.length !== 0 ? gdjs.WorldMapCode.GDPlayerObjects1[0] : null), true, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.WorldMapCode.eventsList4(runtimeScene);} //End of subevents
}

}


{


gdjs.WorldMapCode.eventsList5(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Dungeon_1"), gdjs.WorldMapCode.GDDungeon_95951Objects1);
gdjs.copyArray(runtimeScene.getObjects("Dungeon_2"), gdjs.WorldMapCode.GDDungeon_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("Dungeon_3"), gdjs.WorldMapCode.GDDungeon_95953Objects1);
gdjs.copyArray(runtimeScene.getObjects("Dungeon_4"), gdjs.WorldMapCode.GDDungeon_95954Objects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects, gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595951Objects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects, gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595952Objects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects, gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595953Objects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDPlayerObjects1Objects, gdjs.WorldMapCode.mapOfGDgdjs_9546WorldMapCode_9546GDDungeon_959595954Objects1Objects, true, runtimeScene, false);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PromptText"), gdjs.WorldMapCode.GDPromptTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(false);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(0);
}
{for(var i = 0, len = gdjs.WorldMapCode.GDPromptTextObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPromptTextObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


gdjs.WorldMapCode.eventsList6(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("FlatLightJoystick"), gdjs.WorldMapCode.GDFlatLightJoystickObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDFlatLightJoystickObjects1[i].StickForceX(null) > 0.4 ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDFlatLightJoystickObjects1[k] = gdjs.WorldMapCode.GDFlatLightJoystickObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").simulateControl("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FlatLightJoystick"), gdjs.WorldMapCode.GDFlatLightJoystickObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDFlatLightJoystickObjects1[i].StickForceX(null) < -(0.4) ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDFlatLightJoystickObjects1[k] = gdjs.WorldMapCode.GDFlatLightJoystickObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").simulateControl("Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FlatLightJoystick"), gdjs.WorldMapCode.GDFlatLightJoystickObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDFlatLightJoystickObjects1[i].StickForceY(null) > 0.4 ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDFlatLightJoystickObjects1[k] = gdjs.WorldMapCode.GDFlatLightJoystickObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").simulateControl("Down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("FlatLightJoystick"), gdjs.WorldMapCode.GDFlatLightJoystickObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length;i<l;++i) {
    if ( gdjs.WorldMapCode.GDFlatLightJoystickObjects1[i].StickForceY(null) < -(0.4) ) {
        isConditionTrue_0 = true;
        gdjs.WorldMapCode.GDFlatLightJoystickObjects1[k] = gdjs.WorldMapCode.GDFlatLightJoystickObjects1[i];
        ++k;
    }
}
gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.WorldMapCode.GDPlayerObjects1);
{for(var i = 0, len = gdjs.WorldMapCode.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.WorldMapCode.GDPlayerObjects1[i].getBehavior("TopDownMovement").simulateControl("Up");
}
}
}

}


};

gdjs.WorldMapCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.WorldMapCode.GDPlayerObjects1.length = 0;
gdjs.WorldMapCode.GDPlayerObjects2.length = 0;
gdjs.WorldMapCode.GDDungeon_95951Objects1.length = 0;
gdjs.WorldMapCode.GDDungeon_95951Objects2.length = 0;
gdjs.WorldMapCode.GDDungeon_95952Objects1.length = 0;
gdjs.WorldMapCode.GDDungeon_95952Objects2.length = 0;
gdjs.WorldMapCode.GDDungeon_95953Objects1.length = 0;
gdjs.WorldMapCode.GDDungeon_95953Objects2.length = 0;
gdjs.WorldMapCode.GDDungeon_95954Objects1.length = 0;
gdjs.WorldMapCode.GDDungeon_95954Objects2.length = 0;
gdjs.WorldMapCode.GDWorldMapObjects1.length = 0;
gdjs.WorldMapCode.GDWorldMapObjects2.length = 0;
gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length = 0;
gdjs.WorldMapCode.GDFlatLightJoystickObjects2.length = 0;
gdjs.WorldMapCode.GDPromptTextObjects1.length = 0;
gdjs.WorldMapCode.GDPromptTextObjects2.length = 0;

gdjs.WorldMapCode.eventsList7(runtimeScene);
gdjs.WorldMapCode.GDPlayerObjects1.length = 0;
gdjs.WorldMapCode.GDPlayerObjects2.length = 0;
gdjs.WorldMapCode.GDDungeon_95951Objects1.length = 0;
gdjs.WorldMapCode.GDDungeon_95951Objects2.length = 0;
gdjs.WorldMapCode.GDDungeon_95952Objects1.length = 0;
gdjs.WorldMapCode.GDDungeon_95952Objects2.length = 0;
gdjs.WorldMapCode.GDDungeon_95953Objects1.length = 0;
gdjs.WorldMapCode.GDDungeon_95953Objects2.length = 0;
gdjs.WorldMapCode.GDDungeon_95954Objects1.length = 0;
gdjs.WorldMapCode.GDDungeon_95954Objects2.length = 0;
gdjs.WorldMapCode.GDWorldMapObjects1.length = 0;
gdjs.WorldMapCode.GDWorldMapObjects2.length = 0;
gdjs.WorldMapCode.GDFlatLightJoystickObjects1.length = 0;
gdjs.WorldMapCode.GDFlatLightJoystickObjects2.length = 0;
gdjs.WorldMapCode.GDPromptTextObjects1.length = 0;
gdjs.WorldMapCode.GDPromptTextObjects2.length = 0;


return;

}

gdjs['WorldMapCode'] = gdjs.WorldMapCode;
