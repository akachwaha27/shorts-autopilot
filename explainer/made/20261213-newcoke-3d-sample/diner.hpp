// Zorbly sample: "The New Coke disaster, 1985" cold open. Original scene written for Zorbly on top of the
// MIT-licensed C++ 3D Styles renderer (style #482, petergpt/cpp-3d-styles). Time is in seconds (24 fps).
namespace diner{
 using namespace kitchen;
 const V red=rgb(0xc8202a),silver=rgb(0xd9dde2),brown=rgb(0x3a1a10),bottle=rgb(0x2f6b4a),paper=rgb(0xf6f0e2),
   denim=rgb(0x2c4a6e),shirt=rgb(0xc8202a);
 float tw(float a,float b,float t0,float t1,float t){return mix(a,b,s(t0,t1,t));}
 V twv(V a,V b,float t0,float t1,float t){return mix(a,b,s(t0,t1,t));}
 // phrase starts (from phrases.json)
 constexpr float P0=.25f,P1=5.69f,P2=10.49f,P3=12.21f,P4=16.74f,P5=20.4f,P6=25.08f,P7=27.95f,P8=30.58f,P9=35.73f,
   P10=40.3f,P11=44.37f,P12=50.24f,P13=54.17f,END=58.64f;
 constexpr float CTZ=.92f,CTY=1.26f; // front counter top (z centre, height)
 struct Act{
   float t=0,shock=0,smile=0,alert=0,crouch=0,lean=0,weight=1,upper=1,blink=0;
   V hip,face,cap,handL,handR,look;M torso,head,gripL,gripR;bool fistL=true,fistR=true;
 };
 V mouthOf(const Act& a){return a.face+a.head*V{0,-.23f,.43f};}
 void counter(Stage& d){
   d.box(WOOD,{0,.62f,CTZ},{2.6f,.62f,.32f},teal);
   d.box(WOOD,{0,CTY-.03f,CTZ},{2.66f,.035f,.36f},rgb(0xe8d2a6));
   d.box(METAL,{0,CTY-.075f,CTZ+.36f},{2.66f,.012f,.012f},custard);
   for(int i=-5;i<=5;i++)d.box(WOOD,{i*.48f,.62f,CTZ+.325f},{.2f,.5f,.012f},green);
 }
 void can(Stage& d,V base,M B,float sc,bool classic,float squash=1){
   float w=1/sqrtf(squash);
   auto P=[&](float x,float y,float z){return base+B*V{x*sc*w,y*sc*squash,z*sc*w};};
   d.solid(METAL,P(0,0,0),P(0,.24f,0),.066f*sc*w,red,.066f*sc*w,28);
   d.ell(METAL,P(0,.243f,0),{.061f*sc*w,.012f*sc,.061f*sc*w},silver,B,20);
   d.ell(METAL,P(0,.004f,0),{.062f*sc*w,.01f*sc,.062f*sc*w},silver,B,20);
   // a plain swoosh band (no logos): white for classic, silver for new
   V band=classic?white:silver;
   d.grid(GLAZE,40,4,[&](float u,float v){float a=tau*u,y=.10f+.035f*sinf(a*2+1)+.03f*v;
     return Vertex{P(cosf(a)*.0672f,y,sinf(a)*.0672f),band,{u,v,0}};},true);
 }
 void cup(Stage& d,V p,float sc=1,float tilt=0,M B={}){
   d.solid(GLAZE,p,p+B.y*(.17f*sc),.05f*sc,cream,.062f*sc,22);
   d.ell(MATTE,p+B.y*(.15f*sc),{.056f*sc,.006f,.056f*sc},brown,B,16);
   d.ring(GLAZE,p+B.y*(.17f*sc),B*rx(pi*.5f),.062f*sc,.006f*sc,cream,24,5);
 }
 void letter(Stage& d,V p,M B,float sc=1){
   d.box(CLOTH,p,{.16f*sc,.004f,.1f*sc},paper,B);
   d.box(MATTE,p+B*V{0,.005f,-.02f*sc},{.06f*sc,.001f,.008f*sc},rgb(0x8a8f99),B);
   d.box(MATTE,p+B*V{0,.005f,.01f*sc},{.08f*sc,.001f,.007f*sc},rgb(0x8a8f99),B);
   d.box(CLOTH,p+B*V{.12f*sc,.005f,-.06f*sc},{.02f*sc,.001f,.024f*sc},red,B);
 }
 void crate(Stage& d,V p,float t){
   d.box(WOOD,p+Y*.09f,{.36f,.09f,.22f},rgb(0x9a5a33));
   for(int i=0;i<4;i++)for(int j=0;j<2;j++){
     V b=p+V{-.27f+.18f*i,.02f,-.1f+.2f*j};
     float jig=.006f*sinf(t*9+i*1.3f+j);
     d.solid(GLAZE,b,b+Y*.24f,.045f,bottle,.045f,16);
     d.solid(GLAZE,b+Y*.24f,b+V{jig,.36f,0},.045f,bottle,.016f,14);
     d.ell(METAL,b+V{jig,.365f,0},{.019f,.008f,.019f},custard,{},10);
   }
 }
 // ---- the performer: the #482 cook, re-dressed as a 1985 soda-fountain worker ----
 void head(Stage& d,const Act& a){
   int start=d.verts.size();
   V p=a.face;M B=a.head;
   auto P=[&](float x,float y,float z){return p+B*V{x,y,z};};
   float eyes=(1-.976f*sat(a.blink))*(.867f+.166f*a.alert-.141f*a.smile);
   float smile=a.smile;
   d.globe(SKIN,44,28,[&](V q,float u,float v){
      float cheek=bell((q.y+.25f)*5.01f),base=.193f*q.y+.046f*cheek;
      V local{.448f*(1+base)*q.x,.476f*q.y,.413f*q.z+.064f*sq(q.y)+.017f*cheek};
      float blush=s(.31f,.1f,sq(abs(q.x)-.596f)+sq(q.y+.253f));
      return Vertex{p+B*local,mix(skin,flush,.611f*blush),local};
   });
   d.ell(HAIR,P(0,.129f,-.163f),{.518f,.49f,.399f},hair,B,32);
   d.ell(HAIR,P(0,.238f,-.411f),{.396f,.328f,.218f},ink,B,24);
   for(int j:{-1,1}){
     d.ell(SKIN,P(j*.432f,-.038f,-.026f),{.086f,.121f,.08f},skin,B*rz(-j*.248f),18);
     d.ell(SKIN,P(j*.456f,-.041f,.033f),{.048f,.072f,.021f},flush,B,15);
     float base=.025f+.014f*smile;
     V e=P(.169f*j,base,.383f);
     M E=B*ry(j*.208f)*rz(.096f*j);
     float h=.139f*eyes;
     if(eyes>.126f)d.ell(EYE,e,{.138f,h,.067f*eyes+.002f},white,E,24);
     V shift=norm(B.inv(a.look-e));
     shift.x+=.16f*smile;
     V pupil=e+E*V{.058f*clamp(shift.x,-.85f,.85f)-j*.013f,.052f*shift.y*eyes,.059f*eyes};
     if(eyes>.126f){
       float big=1+.12f*a.shock;
       d.ell(IRIS,pupil,{.081f*big,.093f*eyes*big,.027f*eyes},ink,E,25);
       d.ell(BRIGHT,pupil+E*V{-.027f,.036f*eyes,.026f*eyes},gray(.012f*eyes),{386,316,228},E,11);
     }
     auto lid=[&](float t){float x=cosf(pi*t),y=sinf(pi*t);return e+E*V{j*.14f*x,h*y-.02f*(1-eyes)*y,.009f+.026f*y};};
     d.tube(HAIR,19,8,lid,ink,.013f,.004f,B.z);
     float br=.172f+.07f*a.alert+.017f*smile+.043f*eyes;
     lobe(d,HAIR,P(j*.058f,br,.393f),P(j*.102f,br+.079f,.394f),P(j*.237f,br+.039f,.327f),P(j*.31f,br-.023f,.241f),hair,.034f,.019f,B.z,.59f,-.64f);
     V cheek=P(j*.227f,-.133f+.023f*smile,.31f);
     d.ell(SKIN,cheek,{.144f,.103f,.081f},mix(skin,flush,.36f),B*ry(j*.504f),21);
     for(int i=0;i<7;i++){
       float t=i*.261f;
       V centre=P(j*(.327f+.111f*cosf(t)),.267f-.316f*(t-.383f),-.186f+.349f*sinf(t));
       d.ell(HAIR,centre,{.096f,.119f,.094f},mix(hair,wood,.42f*rnd(i+3)),B*rz(j*.394f),16);
     }
   }
   d.ell(SKIN,P(0,-.084f,.442f),{.088f,.073f,.081f},mix(flush,skin,.631f),B,21);
   float height=.019f+.07f*a.shock+.044f*smile;
   float width=.108f-.03f*a.shock+.063f*smile;
   V mouth=P(0,-.231f+.015f*smile,.391f);
   M L=B*rx(.315f);
   d.globe(MATTE,27,13,[&](V q,float u,float v){
     V local{width*q.x,height*q.y+.073f*smile*sq(q.x),.024f*q.z-.026f*sq(q.x)};
     return Vertex{mouth+L*local,ink,local};});
   d.ell(SKIN,mouth+L*V{0,-height*.54f,.022f},{.619f*width,.397f*height,.011f},flush,L,18);
   if(smile>.05f)lobe(d,GLAZE,mouth+L*V{-width*.937f,.044f,.004f},mouth+L*V{-.052f,.009f,.042f},mouth+L*V{.049f,.012f,.042f},mouth+L*V{width*.931f,.044f,.004f},cream,.023f*smile,.016f*smile,L.z,.586f);
   for(int i=0;i<6;i++){
      float x=i*.104f-.324f;
      V q=P(x,.312f-.27f*x,.321f-.83f*x*x);
      lobe(d,HAIR,q+B*V{.102f,.131f,-.134f},q+B*V{.128f,.071f,.011f},q+B*V{-.043f,-.081f,.016f},q+B*V{-.139f,-.039f,-.062f},mix(hair,wood,.287f*rnd(i)),.099f,.073f,B.z,.52f);
   }
   // 1950s-80s soda-jerk paper cap: a folded white wedge with a red stripe
   V top=P(0,.43f,-.06f);M C=B*rz(.05f);
   d.box(CLOTH,top+C.y*.06f,{.34f,.075f,.2f},white,C*rx(.0f),6,3);
   d.ell(CLOTH,top+C.y*.13f,{.34f,.05f,.12f},white,C,20);
   d.box(CLOTH,top+C*V{0,.01f,.205f},{.345f,.02f,.004f},red,C);
   distort(d,start,p,B,a.upper);
 }
 void body(Stage& d,const Act& a){
   V hip=a.hip;M R=a.torso;
   auto P=[&](float x,float y,float z){return hip+R*V{x,y,z};};
   int torsoStart=d.verts.size();
   d.globe(CLOTH,32,20,[&](V q,float u,float v){
      V local{.382f*q.x*(1-.129f*q.y),.539f*q.y,.27f*q.z};
      return Vertex{P(0,.347f,0)+R*local,white,local};});
   d.bar(SKIN,P(0,.71f,0),P(0,.982f,0),.137f,skin,21);
   // red apron bib + bow tie
   d.grid(PLEAT,30,20,[&](float u,float v){float phi=(u-.5f)*2.1f;float r=.3f+.08f*sq(1-v);
      float y=-.36f+1.0f*v;return Vertex{hip+R*V{r*sinf(phi),y,(r+.03f)*cosf(phi)},red,{phi*.37f,y,0}};});
   for(int j:{-1,1})lobe(d,CLOTH,P(0,.86f,.15f),P(.06f*j,.9f,.17f),P(.13f*j,.88f,.16f),P(.14f*j,.83f,.14f),ink,.05f,.03f,R.z,.55f);
   d.ell(CLOTH,P(0,.86f,.16f),gray(.035f),ink,R,12);
   distort(d,torsoStart,hip,R,a.weight);
   for(int j:{-1,1}){
      V ankle{hip.x+.2f*j,.114f,hip.z+.05f*j};
      V seat=hip+R.x*(.176f*j);
      V knee=knuckle(seat,ankle,.529f,.493f,{.55f*j,.113f,.941f});
      d.bar(CLOTH,seat,knee,.181f,denim,17,.147f);d.ell(CLOTH,knee,gray(.15f),denim,R,16);
      d.bar(CLOTH,knee,ankle,.141f,denim,15,.086f);
      d.ell(MATTE,ankle+Z*.097f,{.156f,.125f,.267f},hair,ry(j*.3f),19);
      V shoulder=hip+R*V{j*.301f/sqrtf(a.weight),.654f*a.weight,.03f};
      V hand=j<0?a.handL:a.handR;
      V elbow=knuckle(shoulder,hand,.553f,.573f,{j*.71f,-.689f,-.29f});
      V unit=norm(hand-elbow);
      d.ell(CLOTH,shoulder,{.187f,.181f,.164f},white,R,18);
      lobe(d,CLOTH,shoulder+R.y*.116f,shoulder,elbow,elbow-unit*.098f,white,.192f,.165f,R.z,.327f);
      d.ell(CLOTH,elbow,gray(.168f),white,R,17);
      d.bar(SKIN,elbow,hand,.112f,skin,19,.071f);
      d.ring(CLOTH,elbow+unit*.06f,orient(unit),.14f,.035f,red,22);
      M B=j<0?a.gripL:a.gripR;bool fist=j<0?a.fistL:a.fistR;
      d.ell(SKIN,hand,{.117f,.094f,.133f},skin,B,18);
      for(int i=0;i<4;i++){
         if(fist){V c=hand+B*V{-.049f,.004f,(i-1.5f)*.054f};d.ell(SKIN,c,{.073f,.088f,.032f},skin,B*rz(.354f),15);}
         else{V c=hand+B*V{.038f,.023f,(i-1.5f)*.053f};d.ell(SKIN,c+B.x*.078f,{.124f,.044f,.032f},skin,B*rz(.111f),15);}
      }
      d.ell(SKIN,hand+B*V{-.037f,.064f,.073f},{.073f,.049f,.053f},skin,B,16);
   }
   head(d,a);
 }
 // ---- acting, shot by shot ----
 Act act(float t){
   Act a;a.t=t;
   float breathe=.012f*sinf(t*2.1f),sway=.025f*sinf(t*.9f);
   a.blink=bell((frac(t/3.1f)-.5f)*40)+bell((frac(t/4.3f+.3f)-.5f)*40);
   a.hip={sway,1.0f+breathe,0};
   float duck=pulse(P7,P7+.5f,P8+1.5f,P8+2.5f,t)*.9f;                 // letters start falling
   float cheer=pulse(P11+.3f,P11+1.f,P12-.6f,P12+.2f,t);
   float hug=pulse(P10,P10+.6f,P11-.4f,P11,t);
   a.crouch=duck;
   a.hip.y-=.16f*duck-.05f*cheer;
   a.weight=1-.12f*duck+.08f*cheer;a.upper=1+.05f*cheer-.06f*duck;
   a.torso=ry(.05f*sinf(t*.7f))*rz(.04f*sinf(t*1.1f)-.08f*hug*0)*rx(.12f*duck+.28f*hug);
   a.face=a.hip+a.torso*V{0,1.187f*a.weight,.027f};
   // expressions
   a.shock=pulse(P1+.2f,P1+.6f,P2-.4f,P2,t)+pulse(P7,P7+.4f,P8+3,P9,t)*.8f+pulse(P6,P6+.3f,P7-.3f,P7,t)*.5f;
   a.smile=pulse(P4+2.0f,P4+2.6f,P5,P5+.5f,t)+pulse(P10+.3f,P10+.8f,P11-.2f,P11+.2f,t)*.7f+cheer+pulse(P13,P13+.5f,END,END+1,t)*.6f;
   a.alert=pulse(P3,P3+.5f,P4,P4+.4f,t)+pulse(P12,P12+.4f,P13,P13+.5f,t);
   // default hands resting on the counter
   V restL{-.42f,CTY+.07f,CTZ-.18f},restR{.42f,CTY+.07f,CTZ-.18f};
   a.handL=restL;a.handR=restR;a.gripL=ry(-.4f);a.gripR=ry(.4f)*rz(pi);a.fistL=true;a.fistR=true;
   a.look=V{0,1.6f,4};
   float turn=0,nod=.2f;
   if(t<P2){ // hook: sip the can, then the double-take
     float sip=pulse(.6f,1.6f,3.2f,4.0f,t);
     a.head=M{};
     V mouth=a.face+V{0,-.23f,.43f};
     V hold{.36f,CTY+.38f,CTZ-.25f};
     a.handR=mix(hold,mouth+V{.12f,-.2f,.06f},sip);a.gripR=ry(.3f)*rx(-.9f*sip);a.fistR=true;
     float down=s(P1+1.5f,P1+2.3f,t),back=s(P1+2.6f,P1+3.2f,t);
     a.handR=mix(mix(a.handR,V{.38f,CTY+.13f,CTZ-.01f},down),restR,back);
     a.look=mix(V{0,1.9f,5},V{.4f,CTY+.4f,CTZ},pulse(4.2f,4.8f,P1+.2f,P1+.6f,t));
     nod=-.2f*sip+.3f*a.shock;
   }else if(t<P5){ // taste test
     float sipA=pulse(P4,P4+.25f,P4+.7f,P4+.95f,t),sipB=pulse(P4+.95f,P4+1.2f,P4+1.6f,P4+1.85f,t),point=s(P4+2,P4+2.4f,t);
     V cupA{-.3f,CTY+.02f,CTZ-.05f},cupB{.3f,CTY+.02f,CTZ-.05f};
     V mouth=a.face+V{0,-.3f,.45f};
     a.handL=mix(mix(restL,cupA+V{-.07f,.08f,0},s(P4-.4f,P4,t)),mouth+V{-.08f,-.12f,.05f},sipA);
     a.handR=mix(mix(restR,cupB+V{.07f,.08f,0},s(P4+.6f,P4+.95f,t)),mouth+V{.08f,-.12f,.05f},sipB);
     a.handR=mix(a.handR,V{.55f,CTY+.55f,CTZ+.1f},point);a.fistR=point<.5f;a.gripR=mix(1.f,0.f,point)>.5f?ry(.4f)*rz(pi):ry(.3f)*rz(-.4f);
     a.look=sipA>.3f?cupA:sipB>.3f?cupB:point>.3f?V{0,1.8f,5}:mix(cupA,cupB,s(P3,P4,t)*.5f+.25f);
     turn=-.25f*sipA+.25f*sipB+.15f*point;nod=.35f-.3f*(sipA+sipB);
   }else if(t<P7){ // the swap: watch the old can leave
     a.look=t<P6?V{-.4f+.9f*s(P5+1.5f,P5+3.5f,t),CTY+.2f,CTZ}:V{-1.4f,CTY,CTZ+.4f};
     float shrug=pulse(P6+.6f,P6+1.0f,P7-.3f,P7,t);
     a.handL=mix(restL,V{-.6f,CTY+.45f,CTZ-.3f},shrug);a.handR=mix(restR,V{.6f,CTY+.45f,CTZ-.3f},shrug);
     a.fistL=a.fistR=shrug<.4f;a.gripL=shrug>.4f?ry(-.3f)*rz(pi*.5f):a.gripL;a.gripR=shrug>.4f?ry(.3f)*rz(pi*.5f):a.gripR;
     turn=-.35f*s(P6,P6+.5f,t);nod=.3f;
   }else if(t<P10){ // letters rain down; hold one up
     a.look=t<P9?V{0,3.5f,.5f}:V{.35f,2.0f,1.2f};
     V cover{0,2.65f,.35f};
     float guard=pulse(P7+.2f,P7+.6f,P8+2,P8+2.6f,t);
     a.handL=mix(restL,cover+V{-.25f,0,0},guard);a.handR=mix(restR,cover+V{.25f,0,0},guard);
     a.fistL=a.fistR=guard<.5f;a.gripL=ry(-.2f)*rz(-pi*.5f*guard);a.gripR=ry(.2f)*rz(pi*.5f*guard);
     float hold=pulse(P9-.3f,P9+.2f,P10-.3f,P10,t);
     a.handR=mix(a.handR,V{.38f,2.05f,1.05f},hold);a.gripR=hold>.5f?ry(.3f)*rx(-.6f):a.gripR;
     nod=-.35f*guard+.15f*hold;turn=.25f*hold;
   }else if(t<P11){ // hoard the bottles
     V crateP{0,CTY,CTZ-.05f};
     a.handL=crateP+V{-.42f,.2f,-.02f};a.handR=crateP+V{.42f,.2f,-.02f};
     a.gripL=ry(-pi*.5f)*rz(pi*.5f);a.gripR=ry(pi*.5f)*rz(-pi*.5f);a.fistL=a.fistR=false;
     a.look=mix(crateP+Y*.3f,V{2.5f,1.9f,4},s(P10+1.4f,P10+2.2f,t));
     turn=.3f*s(P10+1.4f,P10+2.2f,t);nod=.45f*(1-s(P10+1.4f,P10+2.2f,t));
   }else if(t<P12){ // it's back: cheer
     V up{0,3.15f,.25f};
     a.handL=mix(restL,up+V{-.55f,0,0},cheer);a.handR=mix(restR,up+V{.55f,0,0},cheer);
     a.fistL=a.fistR=true;a.gripL=rz(-pi*.5f*cheer);a.gripR=rz(pi*.5f*cheer);
     a.look=t<P11+.8f?V{0,CTY+.3f,CTZ}:V{0,2.2f,5};nod=t<P11+.8f?.4f:-.1f;
   }else{ // a can in each hand: which one?
     V cL{-.42f,CTY+.4f,CTZ-.22f},cR{.42f,CTY+.4f,CTZ-.22f};
     float liftL=s(P12-.1f,P12+.4f,t),liftR=s(P12+.4f,P12+.9f,t);
     a.handL=mix(restL,cL,liftL);a.handR=mix(restR,cR,liftR);
     a.gripL=ry(-.3f);a.gripR=ry(.3f)*rz(pi);
     float which=sinf((t-P12)*1.6f);
     a.look=t<P13?(which<0?cL:cR):V{0,2.1f,5};
     turn=t<P13?.28f*clamp(which*2,-1.f,1.f):0;nod=t<P13?.3f:0;
   }
   a.head=ry(turn+.04f*sinf(t*1.3f))*rz(.03f*sinf(t*.8f)+.08f*a.smile*sinf(t*3))*rx(nod-.2f*a.shock);
   a.cap=a.face+a.head*V{0,.822f*a.upper,0};
   return a;
 }
 void props(Stage& d,const Act& a,float t){
   if(t<P2){ // the can in hand, then set down
     M B=a.gripR*ry(-.3f);
     V base=a.handR+V{-.02f,-.13f,.04f};
     if(t>P1+1.5f){float k=s(P1+1.5f,P1+2.3f,t);base=mix(base,V{.36f,CTY,CTZ-.05f},k);B=k>.5f?M{}:B;if(t>P1+2.3f)base=V{.36f,CTY,CTZ-.05f};}
     can(d,base,B,1.6f,true);
   }else if(t<P5){ // the taste test: two cups plus a long row of test cups
     V cupA{-.3f,CTY+.0f,CTZ-.05f},cupB{.3f,CTY+.0f,CTZ-.05f};
     float sipA=pulse(P4,P4+.25f,P4+.7f,P4+.95f,t),sipB=pulse(P4+.95f,P4+1.2f,P4+1.6f,P4+1.85f,t);
     V pa=mix(cupA,a.handL+V{.06f,-.08f,0},s(P4-.2f,P4,t)*(1-s(P4+.95f,P4+1.15f,t)));
     V pb=mix(cupB,a.handR+V{-.06f,-.08f,0},s(P4+.8f,P4+.95f,t)*(1-s(P4+1.85f,P4+2.05f,t)));
     cup(d,pa,1.5f,0,rx(-.9f*sipA));cup(d,pb,1.5f,0,rx(-.9f*sipB));
     int n=int(18*s(P3,P3+2.5f,t));
     for(int i=0;i<n;i++){float x=-2.4f+i*.28f;if(abs(x)<.6f)continue;cup(d,{x,CTY,CTZ+.12f*(i%2?1:-1)},1.1f);}
   }else if(t<P7){ // the swap
     float out=s(P5+2.3f,P5+3.2f,t),gone=s(P6+.2f,P6+1.0f,t);
     V old{-.0f-1.0f*out-1.2f*gone,CTY-1.6f*sq(gone),CTZ};
     can(d,old,rz(.9f*gone),1.6f,true);
     float drop=s(P5+2.6f,P5+3.3f,t),land=bell((t-(P5+3.3f))/.12f);
     V nw{0,CTY+2.5f*(1-drop),CTZ};
     if(drop>0)can(d,nw,M{},1.6f,false,1-.32f*land+.1f*bell((t-(P5+3.55f))/.1f));
   }else if(t<P10){ // letters
     float rain=s(P7,P7+.3f,t);
     float h=0;
     for(int i=0;i<34;i++){
       float t0=P7+.18f*i+.1f*rnd(i);
       if(t<t0||rain<=0)continue;
       float u=t-t0;
       V slot{.95f+.04f*bipolar(i*5),CTY+.004f+.011f*i,CTZ-.02f};
       if(i%3==0)slot={-1.05f+.04f*bipolar(i*9),CTY+.004f+.012f*(i/3),CTZ};
       V start{slot.x+.35f*bipolar(i*7+1)+(slot.x>0?.2f:-.2f),4.2f,CTZ-.1f+.3f*rnd(i*3+2)};
       float fall=sat(u/1.1f);
       V p=mix(start,slot,fall);p.x+=.25f*sinf(u*5+i)*(1-fall);
       M B=fall<1?rz(sinf(u*6+i)*(1-fall))*rx(cosf(u*5+i*2)*(1-fall)*.8f)*ry(i*.7f):ry(bipolar(i*13)*.4f);
       letter(d,p,B,1.25f);h+=1;
     }
     if(t>P9-.3f){float hold=pulse(P9-.3f,P9+.2f,P10-.3f,P10,t);if(hold>.05f)letter(d,a.handR+V{-.05f,.14f,.06f},rx(1.2f)*rz(.2f),1.6f*hold);}
   }else if(t<P11){
     crate(d,{0,CTY,CTZ-.05f},t);
   }else{
     float back=s(P11+.1f,P11+.7f,t),land=bell((t-(P11+.7f))/.12f);
     if(t<P12){can(d,{0,CTY+2.4f*(1-back),CTZ},M{},1.7f,true,1-.3f*land);}
     else{
       float liftL=s(P12-.1f,P12+.4f,t),liftR=s(P12+.4f,P12+.9f,t);
       V restN{-.3f,CTY,CTZ-.05f},restC{.3f,CTY,CTZ-.05f};
       can(d,mix(restN,a.handL+V{.02f,-.13f,.04f},liftL),liftL>.5f?a.gripL:M{},1.6f,false);
       can(d,mix(restC,a.handR+V{-.02f,-.13f,.04f},liftR),liftR>.5f?a.gripR*ry(-.3f):M{},1.6f,true);
     }
   }
 }
 void camera(Stage& d,const Act& a,float t){
   V tg,eye;float wide,ap=19;
   if(t<P2){float k=s(0,P2,t);tg={.1f,2.0f-.15f*k,.3f};eye=tg+V{1.2f-.6f*k,.35f,5.6f};wide=3.0f-.7f*k;}
   else if(t<P5){float k=s(P2,P5,t);tg={0,1.85f,.45f};eye=tg+V{-.9f+1.6f*k,.35f,6.2f};wide=4.6f-1.0f*s(P4-.5f,P4,t);}
   else if(t<P7){float k=s(P5,P7,t);tg={-.2f*k,1.55f,.75f};eye=tg+V{.5f,.45f,5.2f};wide=3.4f+.4f*k;}
   else if(t<P9){float k=s(P7,P9,t);tg={.0f,2.1f,.4f};eye=tg+V{.3f-.8f*k,.15f,6.4f};wide=4.6f-.5f*k;}
   else if(t<P10){tg={.3f,2.0f,.9f};eye=tg+V{.25f,.1f,4.6f};wide=2.3f-.2f*s(P9,P10,t);}
   else if(t<P11){float k=s(P10,P11,t);tg={0,1.75f,.6f};eye=tg+V{-.6f+.9f*k,.6f,5.4f};wide=3.4f-.3f*k;}
   else if(t<P12){float k=s(P11,P12,t);tg={0,2.35f,.4f};eye=tg+V{.4f,.2f-.2f*k,6.2f};wide=5.2f-.4f*k;}
   else{float k=s(P12,END,t);tg={0,1.95f+.2f*k,.2f-.8f*k};eye=tg+V{.2f+.9f*k,.4f+.8f*k,5.2f+2.8f*k};wide=3.2f+3.6f*sq(k);ap=14;}
   tg.x+=.03f*sinf(t*.6f);tg.y+=.02f*sinf(t*.8f);
   d.view(eye,tg,wide,a.face,ap,.01f*sinf(t*.5f));
 }
 void perform(Stage& d){
   float t=d.frame/24.f;
   Act a=act(t);
   camera(d,a,t);
   d.sun({-.951f,1.038f,.521f},{-.313f,1.792f,0},6.941f);
   d.keep=1.34f;d.key={1.262f,1.034f,.758f};d.edge={1.31f,.721f,.349f};
   d.sky=rgb(0x95b7cb);d.ground=rgb(0xe28158);d.ambient=.361f;d.fill=.194f;d.softness=.134f;
   d.bloom=.081f;d.vignette=.438f;d.grain=1.44f;
   room(d);counter(d);body(d,a);props(d,a,t);
 }
}
