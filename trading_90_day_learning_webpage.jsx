import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Home, BookOpen, LineChart, NotebookPen, BarChart3, User, Edit } from "lucide-react";

/* =====================================================
   LESSON DATABASE (DEFAULT)
===================================================== */

const lessonTitles = [
"What is the Market?","Buyers vs Sellers","Candlestick Basics","Support and Resistance","Trend Basics","Market Structure","Strong vs Weak Highs Lows","Previous Day High Low Close","Liquidity Concepts","Liquidity Sweeps","Range Markets","Breakout vs Fakeout","Timeframes","Multi Timeframe Analysis","Phase 1 Revision","Break of Structure (BOS)","Change of Character (CHOCH)","Internal Structure","Inducement","Liquidity Sweep Logic","Order Blocks","Valid vs Weak Order Blocks","Order Block Mitigation","Fair Value Gap","FVG Trading Logic","Imbalance","Premium vs Discount","Dealing Range","Confluence","Institutional Movement","Chart Case Study 1","Chart Case Study 2","Chart Case Study 3","Chart Case Study 4","Chart Case Study 5","Chart Case Study 6","Chart Case Study 7","Chart Case Study 8","Chart Case Study 9","Chart Case Study 10","Entry Models Overview","Liquidity Sweep Entry","Order Block Entry","FVG Entry","Confirmation Entry","Risk to Reward","Stop Loss Placement","Trade Management","Scaling In Trades","Scaling Out Trades","Replay Practice 1","Replay Practice 2","Replay Practice 3","Replay Practice 4","Replay Practice 5","Replay Practice 6","Replay Practice 7","Replay Practice 8","Replay Practice 9","Replay Practice 10","Strategy Building","Market Sessions","NIFTY Behaviour","BANKNIFTY Behaviour","Volatility","News Impact","Backtesting","Trading Journal","Improving Accuracy","Strategy Refinement","Strategy Optimization","Advanced Confluence","Psychology Basics","Discipline","Avoid Revenge Trading","Risk Management Mastery","Capital Protection","Consistency","Daily Routine","Trading Checklist","Final Backtesting","Becoming a Consistent Trader","Advanced Liquidity Concepts","Market Maker Model","SMC Advanced Concepts","Professional Case Study","Strategy Review","Performance Analysis","Final Assessment"
];

const defaultLessons = lessonTitles.map((title, i) => ({
  day: i + 1,
  title,
  explanation: "Add lesson explanation here.",
  realMarket: "Describe how this concept appears in real markets.",
  proUsage: "Explain how professional traders use this concept.",
  image: ""
}));

/* =====================================================
   LOGIN
===================================================== */

function Login({ setUser }) {
  const [name, setName] = useState("");

  return (
    <div className="flex items-center justify-center h-screen">
      <Card className="w-96">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold">Trading Academy Login</h2>

          <input
            className="border p-2 rounded w-full"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button
            onClick={() => setUser(name)}
            className="bg-black text-white px-4 py-2 rounded w-full"
          >
            Enter Platform
          </button>
        </CardContent>
      </Card>
    </div>
  );
}

/* =====================================================
   LESSON LIST
===================================================== */

function LessonList({ lessons, selectLesson }) {
  return (
    <Card>
      <CardContent className="p-6 space-y-3 max-h-[600px] overflow-y-auto">
        <h2 className="text-xl font-bold">Lessons</h2>

        {lessons.map((l) => (
          <button
            key={l.day}
            onClick={() => selectLesson(l)}
            className="block w-full text-left border p-3 rounded hover:bg-gray-100"
          >
            Day {l.day} — {l.title}
          </button>
        ))}
      </CardContent>
    </Card>
  );
}

/* =====================================================
   LESSON VIEW
===================================================== */

function LessonPage({ lesson, edit }) {
  return (
    <Card>
      <CardContent className="p-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Day {lesson.day}: {lesson.title}</h2>

          <button onClick={edit} className="flex gap-2 text-sm border px-3 py-1 rounded">
            <Edit size={14}/> Edit
          </button>
        </div>

        <div>
          <h3 className="font-semibold">Explanation</h3>
          <p className="text-gray-700 whitespace-pre-line">{lesson.explanation}</p>
        </div>

        {lesson.image && (
          <img src={lesson.image} className="rounded-xl" />
        )}

        <div>
          <h3 className="font-semibold">Real Market Example</h3>
          <p className="text-gray-700 whitespace-pre-line">{lesson.realMarket}</p>
        </div>

        <div>
          <h3 className="font-semibold">Professional Usage</h3>
          <p className="text-gray-700 whitespace-pre-line">{lesson.proUsage}</p>
        </div>
      </CardContent>
    </Card>
  );
}

/* =====================================================
   LESSON EDITOR (CMS SYSTEM)
===================================================== */

function LessonEditor({ lesson, save }) {
  const [data, setData] = useState({ ...lesson });

  const update = (field, value) => {
    setData({ ...data, [field]: value });
  };

  return (
    <Card>
      <CardContent className="p-8 space-y-6">
        <h2 className="text-2xl font-bold">Edit Lesson {lesson.day}</h2>

        <div>
          <label className="text-sm">Title</label>
          <input
            className="border p-2 rounded w-full"
            value={data.title}
            onChange={(e)=>update("title", e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm">Explanation</label>
          <textarea
            className="border p-2 rounded w-full h-32"
            value={data.explanation}
            onChange={(e)=>update("explanation", e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm">Image URL</label>
          <input
            className="border p-2 rounded w-full"
            value={data.image}
            onChange={(e)=>update("image", e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm">Real Market Example</label>
          <textarea
            className="border p-2 rounded w-full h-24"
            value={data.realMarket}
            onChange={(e)=>update("realMarket", e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm">Professional Usage</label>
          <textarea
            className="border p-2 rounded w-full h-24"
            value={data.proUsage}
            onChange={(e)=>update("proUsage", e.target.value)}
          />
        </div>

        <button
          onClick={()=>save(data)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Save Lesson
        </button>
      </CardContent>
    </Card>
  );
}

/* =====================================================
   JOURNAL
===================================================== */

function TradingJournal(){
  const [entry,setEntry]=useState({market:"",result:""});
  const [trades,setTrades]=useState([]);

  useEffect(()=>{
    const saved=localStorage.getItem("trades");
    if(saved) setTrades(JSON.parse(saved));
  },[]);

  const save=()=>{
    const updated=[...trades,entry];
    setTrades(updated);
    localStorage.setItem("trades",JSON.stringify(updated));
    setEntry({market:"",result:""});
  };

  return(
    <Card>
      <CardContent className="p-8 space-y-4">
        <h2 className="text-2xl font-bold">Trading Journal</h2>

        <input className="border p-2 rounded w-full" placeholder="Market"
        value={entry.market}
        onChange={e=>setEntry({...entry,market:e.target.value})}/>

        <input className="border p-2 rounded w-full" placeholder="Result"
        value={entry.result}
        onChange={e=>setEntry({...entry,result:e.target.value})}/>

        <button onClick={save} className="bg-black text-white px-4 py-2 rounded">Save</button>

        {trades.map((t,i)=> (
          <div key={i} className="border p-2 rounded">{t.market} — {t.result}</div>
        ))}

      </CardContent>
    </Card>
  );
}

/* =====================================================
   MAIN PLATFORM
===================================================== */

export default function TradingAcademyPlatform(){

  const [user,setUser]=useState(null);
  const [page,setPage]=useState("lessons");

  const [lessons,setLessons]=useState(()=>{
    const saved=localStorage.getItem("lessons");
    return saved?JSON.parse(saved):defaultLessons;
  });

  const [lesson,setLesson]=useState(null);

  const saveLesson=(data)=>{
    const updated=lessons.map(l=> l.day===data.day?data:l);
    setLessons(updated);
    localStorage.setItem("lessons",JSON.stringify(updated));
    setLesson(data);
    setPage("lessonView");
  };

  if(!user) return <Login setUser={setUser}/>;

  return(

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto grid grid-cols-5 gap-6">

        <div className="bg-white rounded-2xl p-4 shadow space-y-3 h-fit">

          <div className="flex items-center gap-2 mb-2">
            <User size={16}/> {user}
          </div>

          <button onClick={()=>setPage("lessons")}>Lessons</button>
          <button onClick={()=>setPage("journal")}>Trading Journal</button>

        </div>

        <div className="col-span-4 space-y-6">

          {page==="lessons" && (
            <LessonList
              lessons={lessons}
              selectLesson={(l)=>{
                setLesson(l);
                setPage("lessonView");
              }}
            />
          )}

          {page==="lessonView" && lesson && (
            <LessonPage
              lesson={lesson}
              edit={()=>setPage("editLesson")}
            />
          )}

          {page==="editLesson" && lesson && (
            <LessonEditor lesson={lesson} save={saveLesson}/>
          )}

          {page==="journal" && <TradingJournal/>}

        </div>

      </div>

    </div>

  );
}
