function ExecuteScript(strId, triggerObject)
{
  switch (strId)
  {
      case "5psDN5e9cYH":
        Script1(triggerObject);
        break;
      case "6W2jOs76M7F":
        Script2(triggerObject);
        break;
      case "6WxtoIReNtW":
        Script3(triggerObject);
        break;
      case "6OqAU0Sj7ve":
        Script4(triggerObject);
        break;
      case "6FHKlczvZbk":
        Script5(triggerObject);
        break;
      case "5q8cZRzLr1I":
        Script6(triggerObject);
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
var jumpToSlide = player.jumpToSlide;
var jumpToScene = player.jumpToScene;
var jumpToNextSlide = player.jumpToNextSlide;
var jumpToPreviousSlide = player.jumpToPreviousSlide;
var replayTimeline = player.replayTimeline;
var showLayer = player.showLayer;
var hideLayer = player.hideLayer;
var pauseTimeline = player.pauseTimeline;
var resumeTimeline = player.resumeTimeline;
var seekTimeline = player.seekTimeline;
window.Script1 = function(triggerObject)
{
  const target = object('6XEEon8LJYp');
const duration = 750;
const easing = 'ease-out';
const id = '5xX7rb3pQAA';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function(triggerObject)
{
  const target = object('6ebKxjyC3Qq');
const duration = 750;
const easing = 'ease-out';
const id = '5tNYOKfSFR8';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function(triggerObject)
{
  player.once(() => {
const target = object('6fzD1hRd5jN');
const duration = 750;
const easing = 'ease-out';
const id = '63gePxlh35A';
const floatAmount = 5;
const delay = 3000;
addToTimeline(
target.animate(
[ {translate: `0 -${floatAmount}px` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script4 = function(triggerObject)
{
  const target = object('6pXdgJw3HFz');
const duration = 750;
const easing = 'ease-out';
const id = '6CJUjtJQJ2p';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function(triggerObject)
{
  const target = object('6krxjoeyua3');
const duration = 750;
const easing = 'ease-out';
const id = '5qGgZm6cK6R';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function(triggerObject)
{
  const target = object('5rdsubhGpSi');
const duration = 750;
const easing = 'ease-out';
const id = '64sl6bNUuQt';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
