import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

// ── 상수 ──────────────────────────────────────────────
const MONTHS  = ["2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06"];
const MLABELS = ["25년 12월","26년 1월","26년 2월","26년 3월","26년 4월","26년 5월","26년 6월†"];
const STORES  = ["연남","성수","광주","청주"];

const STORE_META = {
  연남: { cat:"3948977", name:"50페이지 연남점", color:"#0f766e", light:"#CCFBF1" },
  성수: { cat:"3948993", name:"50페이지 성수점", color:"#4F46E5", light:"#EDE9FE" },
  광주: { cat:"3948998", name:"50페이지(광주)",  color:"#D97706", light:"#FEF3C7" },
  청주: { cat:"-",        name:"커넥트현대 청주점", color:"#DB2777", light:"#FCE7F3" },
};

const DEVICE_LABELS = {
  // 연남
  ZJ23044348: "기기 A (ZJ23044348)",
  ZJ24070406: "기기 B (ZJ24070406)",
  // 성수
  Z625011285: "기기 A (Z625011285)",
  ZJ24123389: "기기 B (ZJ24123389)",
  ZJ25092176: "기기 C (ZJ25092176)",
  // 광주
  Z625011158: "기기 A (Z625011158)",
  Z625011159: "기기 B (Z625011159)",
  // 청주
  Z625011160: "기기 A (Z625011160)",
};

const DATA = {
  연남: {
    "2025-12":{ total:15728000,count:1472,domestic_amt:9160000, domestic_cnt:802, foreign_amt:6568000, foreign_cnt:670, devices:{ZJ23044348:{amount:7208000,count:678},ZJ24070406:{amount:8520000,count:794}}},
    "2026-01":{ total:14896000,count:1376,domestic_amt:9456000, domestic_cnt:834, foreign_amt:5440000, foreign_cnt:542, devices:{ZJ23044348:{amount:6200000,count:582},ZJ24070406:{amount:8696000,count:794}}},
    "2026-02":{ total:11456000,count:1078,domestic_amt:7664000, domestic_cnt:673, foreign_amt:3792000, foreign_cnt:405, devices:{ZJ23044348:{amount:5368000,count:517},ZJ24070406:{amount:6088000,count:561}}},
    "2026-03":{ total:10320100,count:959, domestic_amt:5808100, domestic_cnt:508, foreign_amt:4512000, foreign_cnt:451, devices:{ZJ23044348:{amount:4688000,count:444},ZJ24070406:{amount:5632000,count:514}}},
    "2026-04":{ total:9364000, count:925, domestic_amt:4141000, domestic_cnt:390, foreign_amt:5223000, foreign_cnt:535, devices:{ZJ23044348:{amount:4867000,count:480},ZJ24070406:{amount:4497000,count:445}}},
    "2026-05":{ total:10108000,count:962, domestic_amt:5329000, domestic_cnt:481, foreign_amt:4779000, foreign_cnt:481, devices:{ZJ23044348:{amount:5685000,count:536},ZJ24070406:{amount:4423000,count:426}}},
    "2026-06":{ total:6080000, count:565, domestic_amt:3000000, domestic_cnt:254, foreign_amt:3080000, foreign_cnt:311, devices:{ZJ23044348:{amount:3872000,count:354},ZJ24070406:{amount:2208000,count:211}}},
  },
  성수: {
    "2025-12":{ total:10336300,count:904, domestic_amt:8768300,  domestic_cnt:754, foreign_amt:1568000, foreign_cnt:150, devices:{Z625011285:{amount:3536100,count:304},ZJ24123389:{amount:3864100,count:342},ZJ25092176:{amount:2936100,count:258}}},
    "2026-01":{ total:22880000,count:2087,domestic_amt:19875600, domestic_cnt:1796,foreign_amt:3004400, foreign_cnt:291, devices:{Z625011285:{amount:5439600,count:499},ZJ24123389:{amount:6220000,count:576},ZJ25092176:{amount:11220400,count:1012}}},
    "2026-02":{ total:23059200,count:2055,domestic_amt:21059200, domestic_cnt:1847,foreign_amt:2000000, foreign_cnt:208, devices:{Z625011285:{amount:5369600,count:483},ZJ24123389:{amount:5526400,count:500},ZJ25092176:{amount:12163200,count:1072}}},
    "2026-03":{ total:14096000,count:1271,domestic_amt:10840000, domestic_cnt:954, foreign_amt:3256000, foreign_cnt:317, devices:{Z625011285:{amount:2376000,count:222},ZJ24123389:{amount:6368000,count:571},ZJ25092176:{amount:5352000,count:478}}},
    "2026-04":{ total:9753600, count:944, domestic_amt:6055600,  domestic_cnt:564, foreign_amt:3698000, foreign_cnt:380, devices:{Z625011285:{amount:3885200,count:374},ZJ24123389:{amount:2907000,count:281},ZJ25092176:{amount:2961400,count:289}}},
    "2026-05":{ total:10362000,count:941, domestic_amt:7710000,  domestic_cnt:688, foreign_amt:2652000, foreign_cnt:253, devices:{Z625011285:{amount:3185000,count:303},ZJ24123389:{amount:4320000,count:378},ZJ25092176:{amount:2857000,count:260}}},
    "2026-06":{ total:5992000, count:544, domestic_amt:4128000,  domestic_cnt:368, foreign_amt:1864000, foreign_cnt:176, devices:{Z625011285:{amount:1848000,count:168},ZJ24123389:{amount:2448000,count:224},ZJ25092176:{amount:1696000,count:152}}},
  },
  광주: {
    "2025-12":{ total:11128000,count:985, domestic_amt:10864000, domestic_cnt:962, foreign_amt:264000,  foreign_cnt:23,  devices:{Z625011158:{amount:4280000,count:391},Z625011159:{amount:6848000,count:594}}},
    "2026-01":{ total:16328000,count:1382,domestic_amt:15712000, domestic_cnt:1329,foreign_amt:616000,  foreign_cnt:53,  devices:{Z625011158:{amount:6776000,count:573},Z625011159:{amount:9552000,count:809}}},
    "2026-02":{ total:9640000, count:849, domestic_amt:9224000,  domestic_cnt:817, foreign_amt:416000,  foreign_cnt:32,  devices:{Z625011158:{amount:3456000,count:317},Z625011159:{amount:6184000,count:532}}},
    "2026-03":{ total:7712000, count:708, domestic_amt:7544000,  domestic_cnt:692, foreign_amt:168000,  foreign_cnt:16,  devices:{Z625011158:{amount:2864000,count:257},Z625011159:{amount:4848000,count:451}}},
    "2026-04":{ total:5567000, count:510, domestic_amt:5383000,  domestic_cnt:493, foreign_amt:184000,  foreign_cnt:17,  devices:{Z625011158:{amount:2352000,count:212},Z625011159:{amount:3215000,count:298}}},
    "2026-05":{ total:7232000, count:650, domestic_amt:6760000,  domestic_cnt:608, foreign_amt:472000,  foreign_cnt:42,  devices:{Z625011158:{amount:2464000,count:221},Z625011159:{amount:4768000,count:429}}},
    "2026-06":{ total:3888000, count:359, domestic_amt:3728000,  domestic_cnt:344, foreign_amt:160000,  foreign_cnt:15,  devices:{Z625011158:{amount:1528000,count:138},Z625011159:{amount:2360000,count:221}}},
  },
  청주: {
    "2025-12":{ total:0, count:0, domestic_amt:0, domestic_cnt:0, foreign_amt:0, foreign_cnt:0, devices:{} },
    "2026-01":{ total:0, count:0, domestic_amt:0, domestic_cnt:0, foreign_amt:0, foreign_cnt:0, devices:{} },
    "2026-02":{ total:0, count:0, domestic_amt:0, domestic_cnt:0, foreign_amt:0, foreign_cnt:0, devices:{} },
    "2026-03":{ total:1520000, count:158, domestic_amt:1504000, domestic_cnt:157, foreign_amt:16000,  foreign_cnt:1,  devices:{Z625011160:{amount:1520000,count:158}}},
    "2026-04":{ total:1106000, count:114, domestic_amt:1090000, domestic_cnt:112, foreign_amt:16000,  foreign_cnt:2,  devices:{Z625011160:{amount:1106000,count:114}}},
    "2026-05":{ total:1460000, count:154, domestic_amt:1460000, domestic_cnt:154, foreign_amt:0,      foreign_cnt:0,  devices:{Z625011160:{amount:1460000,count:154}}},
    "2026-06":{ total:776000,  count:85,  domestic_amt:776000,  domestic_cnt:85,  foreign_amt:0,      foreign_cnt:0,  devices:{Z625011160:{amount:776000,count:85}}},
  },
};

// ── 유틸 ──────────────────────────────────────────────
const fmt   = (n) => (n||0).toLocaleString("ko-KR") + "원";
const fmtM  = (n) => ((n||0)/10000).toFixed(0) + "만";
const pct   = (a,b) => b ? ((a/b)*100).toFixed(1)+"%" : "-";
const sum   = (store, key) => MONTHS.reduce((a,m)=>a+(DATA[store][m][key]||0),0);

const DEVICE_COLORS = ["#6366F1","#10B981","#F59E0B","#EF4444","#8B5CF6"];
const STORE_COLORS  = { 연남:"#0f766e", 성수:"#4F46E5", 광주:"#D97706", 청주:"#DB2777" };

// ── 공통 컴포넌트 ──────────────────────────────────────
const Card = ({label,value,sub,color}) => (
  <div style={{background:"white",borderRadius:"12px",padding:"14px 18px",flex:1,minWidth:"140px",boxShadow:"0 1px 4px rgba(0,0,0,0.08)",borderLeft:`4px solid ${color}`}}>
    <div style={{fontSize:"11px",color:"#6B7280"}}>{label}</div>
    <div style={{fontSize:"17px",fontWeight:700,color,margin:"3px 0"}}>{value}</div>
    <div style={{fontSize:"11px",color:"#9CA3AF"}}>{sub}</div>
  </div>
);

const SectionTitle = ({children}) => (
  <div style={{fontWeight:700,fontSize:"14px",color:"#111827",marginBottom:"12px"}}>{children}</div>
);

const Panel = ({children, style={}}) => (
  <div style={{background:"white",borderRadius:"12px",padding:"18px",boxShadow:"0 1px 4px rgba(0,0,0,0.08)",...style}}>
    {children}
  </div>
);

// ── 메인 대시보드 (매장 필터링 지원) ──────────────────────
function Dashboard({ allowedStores }) {
  const STORES_VISIBLE = STORES.filter(s => allowedStores.includes(s));
  const isSingleStore = STORES_VISIBLE.length === 1;

  const [tab,     setTab]     = useState(0);
  const [store,   setStore]   = useState(isSingleStore ? STORES_VISIBLE[0] : "전체");
  const [devStore,setDevStore] = useState(STORES_VISIBLE[0]);

  const tabs = isSingleStore
    ? ["① 내/외국인 분석","② 월별 매출 추이","③ 월별 매출 분석","④ 기기별 월매출"]
    : ["① 매장별 비교","② 내/외국인 분석","③ 월별 매출 추이","④ 월별 매출 분석","⑤ 기기별 월매출"];

  // 단일 매장 모드에서는 탭 인덱스를 한 단계 밀어서 기존 멀티매장 탭 로직 재사용
  const tabOffset = isSingleStore ? 1 : 0;
  const effectiveTab = tab + tabOffset;

  // ── 데이터 가공 (허용된 매장만) ──
  const totalByStore = STORES_VISIBLE.reduce((acc,s)=>({...acc,[s]:sum(s,"total")}),{});
  const grandTotal   = STORES_VISIBLE.reduce((a,s)=>a+totalByStore[s],0);

  // 월별×매장 데이터 (허용된 매장만 표시)
  const monthlyCombo = MONTHS.map((m,i)=>{
    const row = { name: MLABELS[i] };
    STORES_VISIBLE.forEach(s => { row[s] = DATA[s][m].total; });
    return row;
  });

  // 기기별 월별 데이터
  const deviceData = (s) => {
    const allDevices = [...new Set(MONTHS.flatMap(m=>Object.keys(DATA[s][m].devices)))];
    return {
      allDevices,
      monthly: MONTHS.map((m,i)=>{
        const row = {name:MLABELS[i]};
        allDevices.forEach(d=>{ row[d] = DATA[s][m].devices[d]?.amount || 0; });
        return row;
      }),
    };
  };

  return (
    <div style={{fontFamily:"'Pretendard','Apple SD Gothic Neo',sans-serif",background:"#F1F5F9",minHeight:"100vh",padding:"16px"}}>

      {/* ── 헤더 ── */}
      <div style={{background:"linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#2563EB 100%)",borderRadius:"16px",padding:"22px 26px",marginBottom:"16px",color:"white"}}>
        <div style={{fontSize:"11px",opacity:.7,marginBottom:"4px"}}>
          {isSingleStore ? `${STORES_VISIBLE[0]}점 전용 페이지` : STORES_VISIBLE.map(s=>s+"점").join(" · ")} | 50페이지
        </div>
        <div style={{fontSize:"21px",fontWeight:700}}>
          📊 {isSingleStore ? `${STORES_VISIBLE[0]}점 매출 분석` : "전 매장 통합 매출 분석"}
        </div>
        <div style={{fontSize:"12px",opacity:.8,marginTop:"4px"}}>2025년 12월 ~ 2026년 5월 (6개월)</div>
        <div style={{display:"flex",gap:"20px",marginTop:"14px",flexWrap:"wrap"}}>
          {STORES_VISIBLE.map(s=>(
            <div key={s}>
              <div style={{fontSize:"10px",opacity:.7}}>{s}점 누적매출</div>
              <div style={{fontSize:"16px",fontWeight:700}}>{fmt(totalByStore[s])}</div>
            </div>
          ))}
          {!isSingleStore && (
            <div style={{borderLeft:"1px solid rgba(255,255,255,.3)",paddingLeft:"20px"}}>
              <div style={{fontSize:"10px",opacity:.7}}>{STORES_VISIBLE.length}개 매장 합계</div>
              <div style={{fontSize:"18px",fontWeight:800}}>{fmt(grandTotal)}</div>
            </div>
          )}
        </div>
      </div>


      {/* ── 탭 ── */}
      <div style={{display:"flex",gap:"6px",marginBottom:"14px",flexWrap:"wrap"}}>
        {tabs.map((t,i)=>(
          <button key={i} onClick={()=>setTab(i)} style={{
            padding:"7px 13px",borderRadius:"8px",border:"none",cursor:"pointer",
            fontWeight:tab===i?700:400,fontSize:"12px",
            background:tab===i?"#1e3a5f":"white",
            color:tab===i?"white":"#374151",
            boxShadow:tab===i?"0 2px 8px rgba(30,58,95,.35)":"0 1px 3px rgba(0,0,0,.1)",
            transition:"all .2s",
          }}>{t}</button>
        ))}
      </div>

      {/* ════════════════════════════════════════
          ① 매장별 비교
      ════════════════════════════════════════ */}
      {effectiveTab===0 && !isSingleStore && (
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {/* 요약 카드 */}
          <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
            {STORES_VISIBLE.map(s=>{
              const meta = STORE_META[s];
              const cnt  = sum(s,"count");
              const fAmt = sum(s,"foreign_amt");
              return (
                <div key={s} style={{background:"white",borderRadius:"12px",padding:"16px",flex:1,minWidth:"180px",boxShadow:"0 1px 4px rgba(0,0,0,.08)",borderTop:`4px solid ${meta.color}`}}>
                  <div style={{fontSize:"13px",fontWeight:700,color:meta.color,marginBottom:"8px"}}>{s}점</div>
                  <div style={{fontSize:"11px",color:"#6B7280"}}>총 누적매출</div>
                  <div style={{fontSize:"18px",fontWeight:800,color:"#111827"}}>{fmt(totalByStore[s])}</div>
                  <div style={{display:"flex",gap:"16px",marginTop:"8px"}}>
                    <div>
                      <div style={{fontSize:"10px",color:"#9CA3AF"}}>총 건수</div>
                      <div style={{fontSize:"13px",fontWeight:600,color:"#374151"}}>{cnt.toLocaleString()}건</div>
                    </div>
                    <div>
                      <div style={{fontSize:"10px",color:"#9CA3AF"}}>외국인 비율</div>
                      <div style={{fontSize:"13px",fontWeight:600,color:"#F59E0B"}}>{pct(fAmt,totalByStore[s])}</div>
                    </div>
                    <div>
                      <div style={{fontSize:"10px",color:"#9CA3AF"}}>평균 객단가</div>
                      <div style={{fontSize:"13px",fontWeight:600,color:"#374151"}}>{fmt(Math.round(totalByStore[s]/cnt))}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 매출 비중 파이 */}
          <div style={{display:"flex",gap:"12px",flexWrap:"wrap"}}>
            <Panel style={{flex:1,minWidth:"240px"}}>
              <SectionTitle>매장별 매출 비중</SectionTitle>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={STORES_VISIBLE.map(s=>({name:s+"점",value:totalByStore[s]}))}
                    cx="50%" cy="50%" outerRadius={80} dataKey="value"
                    label={({name,percent})=>`${name} ${(percent*100).toFixed(1)}%`}>
                    {STORES_VISIBLE.map((s,i)=><Cell key={i} fill={STORE_META[s].color}/>)}
                  </Pie>
                  <Tooltip formatter={v=>fmt(v)}/>
                </PieChart>
              </ResponsiveContainer>
            </Panel>

            {/* 월별 매장별 비교 바차트 */}
            <Panel style={{flex:2,minWidth:"300px"}}>
              <SectionTitle>월별 매장별 매출 비교</SectionTitle>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthlyCombo}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6"/>
                  <XAxis dataKey="name" tick={{fontSize:10}}/>
                  <YAxis tickFormatter={fmtM} tick={{fontSize:10}}/>
                  <Tooltip formatter={v=>fmt(v)}/>
                  <Legend/>
                  {STORES_VISIBLE.map(s=><Bar key={s} dataKey={s} fill={STORE_META[s].color} radius={[3,3,0,0]}/>)}
                </BarChart>
              </ResponsiveContainer>
            </Panel>
          </div>

          {/* 월별 매장별 라인 */}
          <Panel>
            <SectionTitle>월별 매출 추이 비교 (라인)</SectionTitle>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyCombo}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6"/>
                <XAxis dataKey="name" tick={{fontSize:11}}/>
                <YAxis tickFormatter={fmtM} tick={{fontSize:10}}/>
                <Tooltip formatter={v=>fmt(v)}/>
                <Legend/>
                {STORES_VISIBLE.map(s=>(
                  <Line key={s} type="monotone" dataKey={s} stroke={STORE_META[s].color} strokeWidth={2.5} dot={{r:4}} activeDot={{r:6}}/>
                ))}
              </LineChart>
            </ResponsiveContainer>
          </Panel>

          {/* 종합 테이블 */}
          <Panel>
            <SectionTitle>매장별 종합 현황</SectionTitle>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:"12px"}}>
                <thead>
                  <tr style={{background:"#F8FAFC"}}>
                    {["매장","총 매출","총 건수","평균 객단가","내국인 매출","외국인 매출","외국인 비율","기기 수"].map(h=>(
                      <th key={h} style={{padding:"9px 12px",textAlign:"center",color:"#374151",fontWeight:600,borderBottom:"1px solid #E5E7EB"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {STORES_VISIBLE.map(s=>{
                    const meta=STORE_META[s];
                    const cnt=sum(s,"count");
                    const dAmt=sum(s,"domestic_amt");
                    const fAmt=sum(s,"foreign_amt");
                    const tot=totalByStore[s];
                    const allDev=new Set(MONTHS.flatMap(m=>Object.keys(DATA[s][m].devices)));
                    return (
                      <tr key={s} style={{borderBottom:"1px solid #F3F4F6"}}>
                        <td style={{padding:"10px 12px",textAlign:"center",fontWeight:700,color:meta.color}}>{s}점</td>
                        <td style={{padding:"10px 12px",textAlign:"right",fontWeight:700,color:"#111827"}}>{fmt(tot)}</td>
                        <td style={{padding:"10px 12px",textAlign:"center"}}>{cnt.toLocaleString()}건</td>
                        <td style={{padding:"10px 12px",textAlign:"right"}}>{fmt(Math.round(tot/cnt))}</td>
                        <td style={{padding:"10px 12px",textAlign:"right",color:"#3B82F6"}}>{fmt(dAmt)}</td>
                        <td style={{padding:"10px 12px",textAlign:"right",color:"#F59E0B"}}>{fmt(fAmt)}</td>
                        <td style={{padding:"10px 12px",textAlign:"center",color:"#6B7280"}}>{pct(fAmt,tot)}</td>
                        <td style={{padding:"10px 12px",textAlign:"center"}}>{allDev.size}대</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      )}

      {/* ════════════════════════════════════════
          ② 내/외국인 분석
      ════════════════════════════════════════ */}
      {effectiveTab===1 && (
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {/* 매장별 내/외 파이 3개 */}
          <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
            {STORES_VISIBLE.map(s=>{
              const dAmt=sum(s,"domestic_amt"), fAmt=sum(s,"foreign_amt"), tot=totalByStore[s];
              const meta=STORE_META[s];
              return (
                <Panel key={s} style={{flex:1,minWidth:"220px"}}>
                  <SectionTitle>{s}점 내/외국인 비율</SectionTitle>
                  <ResponsiveContainer width="100%" height={160}>
                    <PieChart>
                      <Pie data={[{name:"내국인",value:dAmt},{name:"외국인",value:fAmt}]}
                        cx="50%" cy="50%" outerRadius={65} dataKey="value"
                        label={({name,percent})=>`${name}\n${(percent*100).toFixed(1)}%`}>
                        <Cell fill="#3B82F6"/><Cell fill="#F59E0B"/>
                      </Pie>
                      <Tooltip formatter={v=>fmt(v)}/>
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{display:"flex",justifyContent:"space-around",marginTop:"6px",fontSize:"11px"}}>
                    <span style={{color:"#3B82F6",fontWeight:600}}>내국인 {pct(dAmt,tot)}</span>
                    <span style={{color:"#F59E0B",fontWeight:600}}>외국인 {pct(fAmt,tot)}</span>
                  </div>
                </Panel>
              );
            })}
          </div>

          {/* 외국인 비율 추이 비교 */}
          <Panel>
            <SectionTitle>매장별 외국인 매출 비율 추이 (%)</SectionTitle>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MONTHS.map((m,i)=>{
                const row = { name: MLABELS[i] };
                STORES_VISIBLE.forEach(s => {
                  row[s] = parseFloat(pct(DATA[s][m].foreign_amt, DATA[s][m].total)) || 0;
                });
                return row;
              })}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6"/>
                <XAxis dataKey="name" tick={{fontSize:11}}/>
                <YAxis tickFormatter={v=>v+"%"} tick={{fontSize:10}}/>
                <Tooltip formatter={v=>v+"%"}/>
                <Legend/>
                {STORES_VISIBLE.map(s=><Line key={s} type="monotone" dataKey={s} stroke={STORE_META[s].color} strokeWidth={2.5} dot={{r:4}}/>)}
              </LineChart>
            </ResponsiveContainer>
          </Panel>

          {/* 월별 내/외국인 상세 테이블 (매장별) */}
          {STORES_VISIBLE.map(s=>{
            const meta=STORE_META[s];
            return (
              <Panel key={s}>
                <SectionTitle>{s}점 — 월별 내/외국인 상세</SectionTitle>
                <div style={{overflowX:"auto"}}>
                  <table style={{width:"100%",borderCollapse:"collapse",fontSize:"12px"}}>
                    <thead>
                      <tr style={{background:meta.light}}>
                        {["월","내국인 매출","내국인 건수","외국인 매출","외국인 건수","외국인 매출비율","외국인 건수비율"].map(h=>(
                          <th key={h} style={{padding:"8px 10px",textAlign:"center",color:meta.color,fontWeight:600,borderBottom:`2px solid ${meta.color}33`}}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MONTHS.map((m,i)=>{
                        const d=DATA[s][m];
                        return (
                          <tr key={m} style={{borderBottom:"1px solid #F3F4F6",background:i%2===0?"white":"#FAFAFA"}}>
                            <td style={{padding:"8px 10px",textAlign:"center",fontWeight:600}}>{MLABELS[i]}</td>
                            <td style={{padding:"8px 10px",textAlign:"right",color:"#3B82F6",fontWeight:600}}>{fmt(d.domestic_amt)}</td>
                            <td style={{padding:"8px 10px",textAlign:"center"}}>{d.domestic_cnt.toLocaleString()}건</td>
                            <td style={{padding:"8px 10px",textAlign:"right",color:"#F59E0B",fontWeight:600}}>{fmt(d.foreign_amt)}</td>
                            <td style={{padding:"8px 10px",textAlign:"center"}}>{d.foreign_cnt.toLocaleString()}건</td>
                            <td style={{padding:"8px 10px",textAlign:"center",color:"#6B7280"}}>{pct(d.foreign_amt,d.total)}</td>
                            <td style={{padding:"8px 10px",textAlign:"center",color:"#6B7280"}}>{pct(d.foreign_cnt,d.count)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Panel>
            );
          })}
        </div>
      )}

      {/* ════════════════════════════════════════
          ③ 월별 매출 추이
      ════════════════════════════════════════ */}
      {effectiveTab===2 && (
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          <Panel>
            <SectionTitle>월별 총매출 추이 (매장별)</SectionTitle>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={monthlyCombo}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6"/>
                <XAxis dataKey="name" tick={{fontSize:11}}/>
                <YAxis tickFormatter={fmtM} tick={{fontSize:10}}/>
                <Tooltip formatter={v=>fmt(v)}/>
                <Legend/>
                {STORES_VISIBLE.map(s=><Line key={s} type="monotone" dataKey={s} stroke={STORE_META[s].color} strokeWidth={3} dot={{r:5}} activeDot={{r:7}}/>)}
              </LineChart>
            </ResponsiveContainer>
          </Panel>

          <Panel>
            <SectionTitle>월별 거래건수 추이</SectionTitle>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MONTHS.map((m,i)=>{
                const row = { name: MLABELS[i] };
                STORES_VISIBLE.forEach(s => { row[s] = DATA[s][m].count; });
                return row;
              })}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6"/>
                <XAxis dataKey="name" tick={{fontSize:11}}/>
                <YAxis tick={{fontSize:10}}/>
                <Tooltip formatter={v=>v.toLocaleString()+"건"}/>
                <Legend/>
                {STORES_VISIBLE.map(s=><Line key={s} type="monotone" dataKey={s} stroke={STORE_META[s].color} strokeWidth={2.5} dot={{r:4}}/>)}
              </LineChart>
            </ResponsiveContainer>
          </Panel>

          <Panel>
            <SectionTitle>월별 평균 객단가 추이</SectionTitle>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MONTHS.map((m,i)=>{
                const row = { name: MLABELS[i] };
                STORES_VISIBLE.forEach(s => {
                  const d = DATA[s][m];
                  row[s] = d.count > 0 ? Math.round(d.total / d.count) : 0;
                });
                return row;
              })}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6"/>
                <XAxis dataKey="name" tick={{fontSize:11}}/>
                <YAxis tickFormatter={v=>(v/1000).toFixed(0)+"천"} tick={{fontSize:10}}/>
                <Tooltip formatter={v=>fmt(v)}/>
                <Legend/>
                {STORES_VISIBLE.map(s=><Line key={s} type="monotone" dataKey={s} stroke={STORE_META[s].color} strokeWidth={2.5} dot={{r:4}}/>)}
              </LineChart>
            </ResponsiveContainer>
          </Panel>
        </div>
      )}

      {/* ════════════════════════════════════════
          ④ 월별 매출 분석
      ════════════════════════════════════════ */}
      {effectiveTab===3 && (
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {/* 매장 필터 (다중 매장 모드에서만 표시) */}
          {!isSingleStore && (
            <div style={{display:"flex",gap:"6px"}}>
              {["전체",...STORES_VISIBLE].map(s=>(
                <button key={s} onClick={()=>setStore(s)} style={{
                  padding:"6px 12px",borderRadius:"6px",border:"none",cursor:"pointer",
                  fontWeight:store===s?700:400,fontSize:"12px",
                  background:store===s?(STORE_META[s]?.color||"#1e3a5f"):"white",
                  color:store===s?"white":"#374151",
                  boxShadow:"0 1px 3px rgba(0,0,0,.1)",
                }}>{s==="전체"?"전체 보기":s+"점"}</button>
              ))}
            </div>
          )}

          {(store==="전체"?STORES_VISIBLE:[store]).map(s=>{
            const meta=STORE_META[s];
            return (
              <Panel key={s}>
                <SectionTitle style={{color:meta.color}}>{s}점 — 월별 매출 분석</SectionTitle>
                <div style={{overflowX:"auto"}}>
                  <table style={{width:"100%",borderCollapse:"collapse",fontSize:"12px"}}>
                    <thead>
                      <tr style={{background:meta.light}}>
                        {["월","총 매출","거래 건수","평균 객단가","전월 대비"].map(h=>(
                          <th key={h} style={{padding:"8px 12px",textAlign:"center",color:meta.color,fontWeight:700,borderBottom:`2px solid ${meta.color}44`}}>{h}</th>
                        ))}
                      </tr>

                    </thead>
                    <tbody>
                      {MONTHS.map((m,i)=>{
                        const d=DATA[s][m];
                        const avg=Math.round(d.total/d.count);
                        const prev=i>0?DATA[s][MONTHS[i-1]]:null;
                        const growth=prev?(((d.total-prev.total)/prev.total)*100).toFixed(1):"-";
                        const isUp=parseFloat(growth)>=0;
                        return (
                          <tr key={m} style={{borderBottom:"1px solid #F3F4F6",background:i%2===0?"white":"#FAFAFA"}}>
                            <td style={{padding:"8px 12px",textAlign:"center",fontWeight:700}}>{MLABELS[i]}</td>
                            <td style={{padding:"8px 12px",textAlign:"right",fontWeight:700,color:meta.color}}>{fmt(d.total)}</td>
                            <td style={{padding:"8px 12px",textAlign:"center"}}>{d.count.toLocaleString()}건</td>
                            <td style={{padding:"8px 12px",textAlign:"right",color:"#374151"}}>{fmt(avg)}</td>
                            <td style={{padding:"8px 12px",textAlign:"center",fontWeight:600,color:growth==="-"?"#9CA3AF":isUp?"#10B981":"#EF4444"}}>
                              {growth==="-"?"-":`${isUp?"▲":"▼"} ${Math.abs(growth)}%`}
                            </td>
                          </tr>
                        );
                      })}
                      <tr style={{background:"#F0FDF4",fontWeight:700}}>
                        <td style={{padding:"8px 12px",textAlign:"center",color:"#059669"}}>합계/평균</td>
                        <td style={{padding:"8px 12px",textAlign:"right",color:"#059669"}}>{fmt(totalByStore[s])}</td>
                        <td style={{padding:"8px 12px",textAlign:"center",color:"#059669"}}>{sum(s,"count").toLocaleString()}건</td>
                        <td style={{padding:"8px 12px",textAlign:"right",color:"#059669"}}>{fmt(Math.round(totalByStore[s]/sum(s,"count")))}</td>
                        <td style={{padding:"8px 12px",textAlign:"center",color:"#9CA3AF"}}>-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Panel>
            );
          })}
        </div>
      )}

      {/* ════════════════════════════════════════
          ⑤ 기기별 월매출
      ════════════════════════════════════════ */}
      {effectiveTab===4 && (
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {/* 매장 선택 (다중 매장 모드에서만 표시) */}
          {!isSingleStore && (
            <div style={{display:"flex",gap:"6px"}}>
              {STORES_VISIBLE.map(s=>(
                <button key={s} onClick={()=>setDevStore(s)} style={{
                  padding:"6px 14px",borderRadius:"6px",border:"none",cursor:"pointer",
                  fontWeight:devStore===s?700:400,fontSize:"12px",
                  background:devStore===s?STORE_META[s].color:"white",
                  color:devStore===s?"white":"#374151",
                  boxShadow:"0 1px 3px rgba(0,0,0,.1)",
                }}>{s}점</button>
              ))}
            </div>
          )}

          {(() => {
            const s = devStore;
            const meta = STORE_META[s];
            const { allDevices, monthly } = deviceData(s);

            // 기기별 합계
            const deviceTotals = allDevices.map(d=>({
              device: d,
              label: DEVICE_LABELS[d] || d,
              total: MONTHS.reduce((a,m)=>a+(DATA[s][m].devices[d]?.amount||0),0),
              count: MONTHS.reduce((a,m)=>a+(DATA[s][m].devices[d]?.count||0),0),
            }));

            return (
              <>
                {/* 기기별 합계 카드 */}
                <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
                  {deviceTotals.map((dt,i)=>(
                    <div key={dt.device} style={{background:"white",borderRadius:"12px",padding:"14px 18px",flex:1,minWidth:"160px",boxShadow:"0 1px 4px rgba(0,0,0,.08)",borderLeft:`4px solid ${DEVICE_COLORS[i]}`}}>
                      <div style={{fontSize:"10px",color:"#6B7280",marginBottom:"2px"}}>{s}점</div>
                      <div style={{fontSize:"12px",fontWeight:700,color:DEVICE_COLORS[i]}}>{DEVICE_LABELS[dt.device]||dt.device}</div>
                      <div style={{fontSize:"16px",fontWeight:800,color:"#111827",marginTop:"4px"}}>{fmt(dt.total)}</div>
                      <div style={{fontSize:"11px",color:"#9CA3AF",marginTop:"2px"}}>{dt.count.toLocaleString()}건 · 객단가 {fmt(Math.round(dt.total/dt.count))}</div>
                    </div>
                  ))}
                </div>

                {/* 기기별 월매출 라인 차트 */}
                <Panel>
                  <SectionTitle>{s}점 — 기기별 월매출 추이</SectionTitle>
                  <ResponsiveContainer width="100%" height={240}>
                    <LineChart data={monthly}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6"/>
                      <XAxis dataKey="name" tick={{fontSize:11}}/>
                      <YAxis tickFormatter={fmtM} tick={{fontSize:10}}/>
                      <Tooltip formatter={v=>fmt(v)}/>
                      <Legend formatter={v=>DEVICE_LABELS[v]||v}/>
                      {allDevices.map((d,i)=>(
                        <Line key={d} type="monotone" dataKey={d} stroke={DEVICE_COLORS[i]} strokeWidth={2.5} dot={{r:4}} activeDot={{r:6}} name={d}/>
                      ))}
                    </LineChart>
                  </ResponsiveContainer>
                </Panel>

                {/* 기기별 월매출 바 차트 */}
                <Panel>
                  <SectionTitle>{s}점 — 기기별 월매출 비교 (막대)</SectionTitle>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={monthly}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6"/>
                      <XAxis dataKey="name" tick={{fontSize:11}}/>
                      <YAxis tickFormatter={fmtM} tick={{fontSize:10}}/>
                      <Tooltip formatter={v=>fmt(v)}/>
                      <Legend formatter={v=>DEVICE_LABELS[v]||v}/>
                      {allDevices.map((d,i)=>(
                        <Bar key={d} dataKey={d} fill={DEVICE_COLORS[i]} radius={[3,3,0,0]} name={d}/>
                      ))}
                    </BarChart>
                  </ResponsiveContainer>
                </Panel>

                {/* 기기별 상세 테이블 */}
                <Panel>
                  <SectionTitle>{s}점 — 기기별 월매출 상세 테이블</SectionTitle>
                  <div style={{overflowX:"auto"}}>
                    <table style={{width:"100%",borderCollapse:"collapse",fontSize:"12px"}}>
                      <thead>
                        <tr style={{background:meta.light}}>
                          <th style={{padding:"8px 12px",textAlign:"center",color:meta.color,fontWeight:700,borderBottom:`2px solid ${meta.color}44`}}>월</th>
                          {allDevices.map((d,i)=>(
                            <th key={d} colSpan={2} style={{padding:"8px 12px",textAlign:"center",color:DEVICE_COLORS[i],fontWeight:700,borderBottom:`2px solid ${DEVICE_COLORS[i]}55`}}>
                              {DEVICE_LABELS[d]||d}
                            </th>
                          ))}
                          <th style={{padding:"8px 12px",textAlign:"center",color:"#059669",fontWeight:700,borderBottom:"2px solid #6EE7B733"}}>월 합계</th>
                        </tr>
                        <tr style={{background:"#FAFAFA"}}>
                          <th style={{padding:"6px 12px",textAlign:"center",color:"#6B7280",fontSize:"11px"}}></th>
                          {allDevices.flatMap((_,i)=>[
                            <th key={`a${i}`} style={{padding:"6px 8px",textAlign:"right",color:DEVICE_COLORS[i],fontSize:"10px"}}>매출</th>,
                            <th key={`b${i}`} style={{padding:"6px 8px",textAlign:"center",color:DEVICE_COLORS[i],fontSize:"10px"}}>건수</th>,
                          ])}
                          <th style={{padding:"6px 12px",textAlign:"right",color:"#059669",fontSize:"11px"}}></th>
                        </tr>
                      </thead>
                      <tbody>
                        {MONTHS.map((m,i)=>{
                          const row=DATA[s][m];
                          return (
                            <tr key={m} style={{borderBottom:"1px solid #F3F4F6",background:i%2===0?"white":"#FAFAFA"}}>
                              <td style={{padding:"8px 12px",textAlign:"center",fontWeight:700}}>{MLABELS[i]}</td>
                              {allDevices.flatMap((d,di)=>[
                                <td key={`a${di}`} style={{padding:"8px 8px",textAlign:"right",color:DEVICE_COLORS[di],fontWeight:600}}>
                                  {row.devices[d] ? fmt(row.devices[d].amount) : "-"}
                                </td>,
                                <td key={`b${di}`} style={{padding:"8px 8px",textAlign:"center",color:"#6B7280"}}>
                                  {row.devices[d] ? row.devices[d].count+"건" : "-"}
                                </td>,
                              ])}
                              <td style={{padding:"8px 12px",textAlign:"right",fontWeight:700,color:"#059669"}}>{fmt(row.total)}</td>
                            </tr>
                          );
                        })}
                        <tr style={{background:"#F0FDF4",fontWeight:700}}>
                          <td style={{padding:"8px 12px",textAlign:"center",color:"#059669"}}>합계</td>
                          {allDevices.flatMap((d,di)=>[
                            <td key={`a${di}`} style={{padding:"8px 8px",textAlign:"right",color:DEVICE_COLORS[di],fontWeight:700}}>
                              {fmt(deviceTotals[di].total)}
                            </td>,
                            <td key={`b${di}`} style={{padding:"8px 8px",textAlign:"center",color:"#6B7280"}}>
                              {deviceTotals[di].count}건
                            </td>,
                          ])}
                          <td style={{padding:"8px 12px",textAlign:"right",fontWeight:700,color:"#059669"}}>{fmt(totalByStore[s])}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Panel>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 비밀번호 게이트 + 접근 권한 관리
// ════════════════════════════════════════════════════════════

// 비밀번호 → 매장 매핑 (실제 운영 시 더 안전한 방식으로 교체 권장)
const PASSWORD_TO_STORE = {
  "yeonnam2026": "연남",
  "seongsu2026": "성수",
  "gwangju2026": "광주",
  "cheongju2026": "청주",
  "headquarters2026": "전체",
};

function LoginGate({ onSuccess }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const matched = PASSWORD_TO_STORE[pw.trim()];
    if (matched) {
      setError("");
      onSuccess(matched);
    } else {
      setError("비밀번호가 올바르지 않습니다.");
    }
  };

  return (
    <div style={{
      minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:"#F1F5F9", fontFamily:"'Pretendard','Apple SD Gothic Neo',sans-serif", padding:"20px"
    }}>
      <form onSubmit={handleSubmit} style={{
        background:"white", borderRadius:"16px", padding:"32px 28px", width:"100%", maxWidth:"360px",
        boxShadow:"0 4px 24px rgba(0,0,0,0.08)", textAlign:"center"
      }}>
        <div style={{
          width:"56px", height:"56px", borderRadius:"50%", background:"#1e3a5f22",
          display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", fontSize:"24px"
        }}>🔒</div>
        <div style={{ fontSize:"11px", color:"#94a3b8", fontWeight:600, marginBottom:"4px" }}>50페이지 매출 대시보드</div>
        <div style={{ fontSize:"18px", fontWeight:800, color:"#0f172a", marginBottom:"20px" }}>
          비밀번호를 입력하세요
        </div>
        <input
          type="password"
          value={pw}
          onChange={(e)=>setPw(e.target.value)}
          placeholder="비밀번호 입력"
          autoFocus
          style={{
            width:"100%", padding:"12px 14px", borderRadius:"10px", border:"1px solid #e2e8f0",
            fontSize:"14px", outline:"none", marginBottom:"12px", boxSizing:"border-box"
          }}
        />
        {error && (
          <div style={{ color:"#ef4444", fontSize:"12px", marginBottom:"12px", textAlign:"left" }}>{error}</div>
        )}
        <button type="submit" style={{
          width:"100%", padding:"12px", borderRadius:"10px", border:"none",
          background:"#1e3a5f", color:"white", fontWeight:700, fontSize:"14px", cursor:"pointer"
        }}>
          입장하기
        </button>
        <div style={{ fontSize:"11px", color:"#cbd5e1", marginTop:"16px" }}>
          비밀번호는 본사로부터 전달받은 정보를 사용하세요.<br/>
          입력하신 비밀번호에 따라 해당 매장 화면으로 자동 연결됩니다.
        </div>
      </form>
    </div>
  );
}

export default function App() {
  const [authedStore, setAuthedStore] = useState(null); // null | "연남" | "성수" | "광주" | "전체"

  if (!authedStore) {
    return <LoginGate onSuccess={(store)=>setAuthedStore(store)} />;
  }

  const allowedStores = authedStore === "전체" ? STORES : [authedStore];
  return <Dashboard allowedStores={allowedStores} />;
}

