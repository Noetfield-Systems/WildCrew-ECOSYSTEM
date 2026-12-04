import {mission} from "../sdk/mission.mjs";
console.log(JSON.stringify(mission("Review a proposed product change",[{id:"research",agent:"research",instruction:"List assumptions and evidence."},{id:"review",agent:"review",instruction:"Identify failure modes."}],1),null,2));
