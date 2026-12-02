export type PhoneScreen = 'intro'|'home'|'transfer';

export function PhoneAnchor({id,screen='home',scale=1,rotateX=0,rotateY=0,rotateZ=0}:{id:string;screen?:PhoneScreen;scale?:number;rotateX?:number;rotateY?:number;rotateZ?:number}) {
 return <div id={`phone-anchor-${id}`} className="phone-anchor" data-phone-anchor={id} data-phone-screen={screen} data-phone-scale={scale} data-phone-rotate-x={rotateX} data-phone-rotate-y={rotateY} data-phone-rotate-z={rotateZ} aria-hidden="true"/>;
}
