const back = ['R','N','B','Q','K','B','N','R'];
export const initialBoard = () => {
  const b = Array.from({length:8},()=>Array(8).fill(null));
  for(let c=0;c<8;c++){ b[0][c]={type:back[c],color:'b'}; b[1][c]={type:'P',color:'b'}; b[6][c]={type:'P',color:'w'}; b[7][c]={type:back[c],color:'w'}; }
  return b;
};
export const clone = s => JSON.parse(JSON.stringify(s));
export const squareName = ([r,c]) => 'abcdefgh'[c] + (8-r);
const inside=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
export function findKing(board,color){for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(board[r][c]?.type==='K'&&board[r][c].color===color)return [r,c];return null;}
export function isAttacked(board,r,c,by){
  const pawnDir=by==='w'?-1:1;
  for(const dc of [-1,1]){const rr=r-pawnDir,cc=c+dc;if(inside(rr,cc)&&board[rr][cc]?.type==='P'&&board[rr][cc].color===by)return true;}
  for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){const rr=r+dr,cc=c+dc;if(inside(rr,cc)&&board[rr][cc]?.type==='N'&&board[rr][cc].color===by)return true;}
  for(const [dr,dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){let rr=r+dr,cc=c+dc,step=1;while(inside(rr,cc)){const p=board[rr][cc];if(p){if(p.color===by&&(p.type==='Q'||(step===1&&p.type==='K')||(dr===0||dc===0?p.type==='R':p.type==='B')))return true;break;}rr+=dr;cc+=dc;step++;}}
  return false;
}
export const inCheck=(board,color)=>{const k=findKing(board,color);return k?isAttacked(board,k[0],k[1],color==='w'?'b':'w'):false;};
function pseudo(board,r,c,state){
  const p=board[r][c];if(!p)return[];const out=[],add=(rr,cc,extra={})=>{if(inside(rr,cc)&&(!board[rr][cc]||board[rr][cc].color!==p.color))out.push({from:[r,c],to:[rr,cc],...extra});};
  const slide=dirs=>dirs.forEach(([dr,dc])=>{let rr=r+dr,cc=c+dc;while(inside(rr,cc)){if(!board[rr][cc])out.push({from:[r,c],to:[rr,cc]});else{if(board[rr][cc].color!==p.color)out.push({from:[r,c],to:[rr,cc]});break;}rr+=dr;cc+=dc;}});
  if(p.type==='P'){
    const d=p.color==='w'?-1:1,start=p.color==='w'?6:1;
    if(inside(r+d,c)&&!board[r+d][c]){add(r+d,c);if(r===start&&!board[r+2*d][c])add(r+2*d,c,{double:true});}
    for(const dc of [-1,1]){const rr=r+d,cc=c+dc;if(inside(rr,cc)&&board[rr][cc]&&board[rr][cc].color!==p.color)add(rr,cc);if(state.ep&&state.ep[0]===rr&&state.ep[1]===cc)add(rr,cc,{enPassant:true});}
  } else if(p.type==='N') for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]])add(r+dr,c+dc);
  else if(p.type==='B')slide([[-1,-1],[-1,1],[1,-1],[1,1]]);
  else if(p.type==='R')slide([[-1,0],[1,0],[0,-1],[0,1]]);
  else if(p.type==='Q')slide([[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]);
  else if(p.type==='K'){
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if(dr||dc)add(r+dr,c+dc);
    const row=p.color==='w'?7:0,enemy=p.color==='w'?'b':'w';
    if(r===row&&c===4&&!inCheck(board,p.color)){
      if(state.castling[p.color+'K']&&board[row][7]?.type==='R'&&board[row][7].color===p.color&&!board[row][5]&&!board[row][6]&&!isAttacked(board,row,5,enemy)&&!isAttacked(board,row,6,enemy))out.push({from:[r,c],to:[row,6],castle:'K'});
      if(state.castling[p.color+'Q']&&board[row][0]?.type==='R'&&board[row][0].color===p.color&&!board[row][1]&&!board[row][2]&&!board[row][3]&&!isAttacked(board,row,3,enemy)&&!isAttacked(board,row,2,enemy))out.push({from:[r,c],to:[row,2],castle:'Q'});
    }
  }
  return out;
}
export function applyMove(state,move,promotion='Q'){
  const s=clone(state),b=s.board,[r,c]=move.from,[rr,cc]=move.to,p=b[r][c],captured=move.enPassant?b[r][cc]:b[rr][cc];
  b[rr][cc]=p;b[r][c]=null;if(move.enPassant)b[r][cc]=null;
  if(move.castle){const row=r,rookFrom=move.castle==='K'?7:0,rookTo=move.castle==='K'?5:3;b[row][rookTo]=b[row][rookFrom];b[row][rookFrom]=null;}
  if(p.type==='P'&&(rr===0||rr===7))b[rr][cc]={type:promotion,color:p.color};
  if(p.type==='K'){s.castling[p.color+'K']=false;s.castling[p.color+'Q']=false;}
  if(p.type==='R'){if(r===7&&c===0)s.castling.wQ=false;if(r===7&&c===7)s.castling.wK=false;if(r===0&&c===0)s.castling.bQ=false;if(r===0&&c===7)s.castling.bK=false;}
  if(captured?.type==='R'){if(rr===7&&cc===0)s.castling.wQ=false;if(rr===7&&cc===7)s.castling.wK=false;if(rr===0&&cc===0)s.castling.bQ=false;if(rr===0&&cc===7)s.castling.bK=false;}
  s.ep=p.type==='P'&&Math.abs(rr-r)===2?[(rr+r)/2,c]:null;s.turn=p.color==='w'?'b':'w';s.halfmove=p.type==='P'||captured?0:s.halfmove+1;if(p.color==='b')s.fullmove++;
  return {...s,captured};
}
export function legalMoves(state,color=state.turn){const out=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(state.board[r][c]?.color===color)for(const m of pseudo(state.board,r,c,state)){const n=applyMove({...state,turn:color},m);if(!inCheck(n.board,color))out.push(m);}return out;}
export function newGame(){return {board:initialBoard(),turn:'w',castling:{wK:true,wQ:true,bK:true,bQ:true},ep:null,halfmove:0,fullmove:1};}
export function notation(state,move,allMoves,after,promotion='Q'){
  const p=state.board[move.from[0]][move.from[1]],capture=!!(state.board[move.to[0]][move.to[1]]||move.enPassant);let s='';
  if(move.castle)s=move.castle==='K'?'O-O':'O-O-O';else{
    if(p.type!=='P')s=p.type;
    if(p.type!=='P'){const rivals=allMoves.filter(m=>m!==move&&m.to[0]===move.to[0]&&m.to[1]===move.to[1]&&state.board[m.from[0]][m.from[1]]?.type===p.type);if(rivals.length){const sameFile=rivals.some(m=>m.from[1]===move.from[1]),sameRank=rivals.some(m=>m.from[0]===move.from[0]);s+=!sameFile?'abcdefgh'[move.from[1]]:!sameRank?8-move.from[0]:squareName(move.from);}}
    else if(capture)s+='abcdefgh'[move.from[1]];
    if(capture)s+='x';s+=squareName(move.to);if(p.type==='P'&&(move.to[0]===0||move.to[0]===7))s+='='+promotion;
  }
  if(inCheck(after.board,after.turn))s+=legalMoves(after).length?' +':'#';return s;
}
