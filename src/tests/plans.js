const g=v=>['go',v],t=x=>['tap',x];
module.exports={
cb:{steps:[['shot','ch1'],t('bed'),t('under'),g(1),['shot','c1desk'],t('clock'),t('nb'),t('memo'),t('bag'),['shot','c1bag'],['wheel','702'],g(2),['shot','c1win'],t('window'),t('cup'),t('secret'),g(3),['shot','c1door'],t('plate'),t('door'),['look','note'],['next'],
 ['shot','ch2'],t('palette'),t('easel'),g(1),t('photos'),['shot','c2photo'],['seq',[1,3,2,0]],['shot','c2wall'],g(2),['shot','c2bar'],t('rc'),t('dough'),g(3),t('st'),['shot','c2st'],['close'],t('secret'),['hint'],g(0),t('deer'),g(2),t('cellar'),['next'],
 ['shot','k3'],t('cups'),t('recipe'),t('apron'),g(1),['shot','k3cab'],t('cab'),['pad','5213'],t('cab'),g(2),['shot','k3oven'],t('secret'),g(3),['shot','k3back'],t('back'),['next'],
 ['shot','k4'],t('sketch'),g(1),['shot','k4ryu'],t('log'),t('secret'),g(3),['shot','k4st'],t('poster'),t('notice'),g(2),t('opad'),['pad','0702'],['shot','k4office'],t('board'),t('hooks'),g(3),t('stairs'),['next'],
 ['shot','ch5'],t('jars'),g(1),['shot','c3bench'],t('frame'),['rub'],t('rn'),t('tube'),g(2),t('secret'),g(3),['shot','c3door'],t('dial'),['pad','1994'],['shot','c3prof'],['final',[1,0]]]}
};
module.exports.sc={steps:[['shot','dark'],g(2),['shot','lock'],t('locker'),['shot','scare'],g(0),['shot','board'],t('board'),t('roll'),['shot','roll'],['close'],g(1),['shot','desks'],t('secret'),t('desks'),['seq',[2,3,1,0]],g(3),t('door'),['next'],
 ['shot','ch2'],g(1),['shot','shelf'],t('shelf'),t('photo'),t('secret'),g(2),t('window'),['shot','fog'],['rub'],['shot','win'],g(0),t('piano'),['shot','piano'],['seq',[5,4,2,1,2,0]],g(3),t('door'),['next'],
 ['shot','s3'],t('lamps'),['shot','s3lamp'],['cyc',[0,1,2]],t('secret'),g(1),t('case'),['shot','s3case'],g(2),t('model'),['shot','s3model'],t('model'),t('nb'),['close'],g(3),t('door'),['next'],
 ['shot','s4'],g(1),t('card'),['shot','s4card'],['close'],g(0),t('shelf'),['shot','s4shelf'],['pad','813.7'],['close'],g(2),t('secret'),t('book2'),['shot','s4read'],g(3),t('door'),['next'],
 ['shot','ch5'],t('diary'),['close'],g(1),t('trophy'),g(2),t('safe'),['wheel','1014'],g(3),t('secret'),['shot','win3'],g(0),t('ddesk'),['final',[1,0,2]]]};
module.exports.ob={steps:[['shot','dark'],t('screen'),t('hana'),g(1),t('panel'),['shot','panel'],['cyc',[1,0,1,1]],['shot','pow'],g(0),t('secret'),g(2),t('locker'),['shot','alpha'],['wheel','HANA'],t('locker'),['shot','locker'],g(3),t('reader'),['next'],
 ['shot','ch2'],t('log'),['shot','log'],['close'],g(1),['shot','air'],t('mixer'),['cyc',[0,1,2]],g(2),t('secret'),t('map'),['shot','nav'],['pad','D3'],['shot','map'],['next'],
 ['shot','o3'],t('trays'),t('secret'),g(1),t('valves'),['shot','o3valve'],['shot','o3rot0'],['rot',[1,1,1,0,0,1]],['shot','o3water'],g(2),t('chart'),t('lights'),['cyc',[0,1,2]],['shot','o3grow'],['next'],
 ['shot','o4'],g(2),t('chart'),t('memo'),['shot','o4arch'],t('secret'),g(0),t('apanel'),['shot','o4dir0'],['dir','RRUU'],['shot','o4ant'],g(1),t('radio'),['pad','145.80'],['shot','o4mj'],['next'],
 ['shot','ch5'],t('manual'),g(1),t('ign'),['seq',[2,1,0,3]],g(2),['shot','core'],t('plaque'),g(3),t('secret'),g(0),t('pod'),['pad','0803'],['final',[0,1,2]]]};
module.exports.mo={steps:[['shot','c1'],g(2),t('cup'),t('fridge'),t('secret'),g(0),t('cat'),t('bed'),g(1),['shot','desk'],t('cal'),t('post'),g(3),t('door'),['pad','7230'],['next'],
 ['shot','m2'],t('route'),g(1),['shot','m2shop'],t('pos'),['pad','1450'],g(3),['shot','m2walk'],t('secret'),g(0),t('arr'),['set',[1]],g(2),t('reader'),['shot','m2bus'],t('bell'),['set',[1]],['next'],
 ['shot','ch3'],t('gate'),g(2),['shot','cafe'],t('coffee'),t('poster'),t('secret'),g(1),['shot','guard'],t('guard'),['eval','window.RM.mo.S.f'],t('guard'),['eval','window.RM.mo.S.cu'],['set',[1]],t('post'),g(3),t('panel'),['shot','elev'],['seq',[0,1,4]],['next'],
 ['shot','m4'],t('printer'),g(1),['shot','m4pantry'],t('cab'),g(0),t('printer'),t('printer'),['shot','m4jam'],['wire',[1,2,0]],g(2),['shot','m4board'],t('resv'),t('secret'),g(0),t('printer'),['pad','10'],['shot','m4print'],['next'],
 ['shot','ch5'],t('bag'),['shot','cat'],t('pc'),['pad','0222'],t('pc'),['shot','ppt'],['slide'],g(2),t('wclock'),g(3),t('secret'),g(1),t('remote'),['final',[0,1,2]]]};

module.exports.ep={steps:[['shot','e1'],t('c_cb'),t('c_lh'),t('c_mo'),t('c_ob'),g(1),['shot','e2'],t('c_mu'),t('c_sc'),t('c_p3'),g(2),['shot','e3'],t('letter'),['close'],t('drawer'),t('lock'),['shot','e3lock'],['seq',[2,6,1,5,0,3,4]],t('drawer'),['shot','e3pic'],['slide'],g(3),t('secret'),['shot','e4'],t('door'),['final',[0,1,2]]]};
