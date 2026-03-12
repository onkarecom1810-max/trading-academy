import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Home, BookOpen, NotebookPen, BarChart3, User, Edit, Brain } from "lucide-react";

/* =====================================================
LEVEL‑3 TRADING ACADEMY PLATFORM
Features:
• Lesson Builder (text + image blocks)
• Quiz system
• TradingView chart area
• Progress tracking
• Trading journal
• Performance dashboard
===================================================== */

/* =====================================================
LESSON DATABASE
===================================================== */

const lessonTitles = [
"What is the Market?","Buyers vs Sellers","Candlestick Basics","Support and Resistance","Trend Basics","Market Structure","Strong vs Weak Highs Lows","Previous Day High Low Close","Liquidity Concepts","Liquidity Sweeps","Range Markets","Breakout vs Fakeout","Timeframes","Multi Timeframe Analysis","Phase 1 Revision","Break of Structure (BOS)","Change of Character (CHOCH)","Internal Structure","Inducement","Liquidity Sweep Logic","Order Blocks","Valid vs Weak Order Blocks","Order Block Mitigation","Fair Value Gap","FVG Trading Logic","Imbalance","Premium vs Discount","Dealing Range","Confluence","Institutional Movement","Entry Models Overview","Liquidity Sweep Entry","Order Block Entry","FVG Entry","Confirmation Entry","Risk to Reward","Stop Loss Placement","Trade Management","Scaling In Trades","Scaling Out Trades","Strategy Building","Market Sessions","NIFTY Behaviour","BANKNIFTY Behaviour","Volatility","News Impact","Backtesting","Trading Journal","Improving Accuracy","Strategy Refinement","Strategy Optimization","Advanced Confluence","Psychology Basics","Discipline","Avoid Revenge Trading","Risk Management Mastery","Capital Protection","Consistency","Daily Routine","Trading Checklist","Final Backtesting","Becoming a Consistent Trader","Advanced Liquidity Concepts","Market Maker Model","SMC Advanced Concepts","Professional Case Study","Strategy Review","Performance Analysis","Final Assessment"
];

// Automatic lesson content generator
const generateLessonContent = (title) => {
  const lower = title.toLowerCase();

  const sections = {
    definition: "",
    explanation: "",
    market: "",
    professional: "",
    example: "",
    questions: ""
  };

  if (lower.includes("market")) {
    sections.definition = "The market is a continuous auction where buyers and sellers interact to determine price.";
    sections.explanation = "Price moves because of imbalance between buying pressure and selling pressure. When buyers are aggressive, price rises. When sellers dominate, price falls.";
  } else if (lower.includes("buyer") || lower.includes("seller")) {
    sections.definition = "Every price movement is caused by interaction between buyers and sellers.";
    sections.explanation = "Buyers enter when they expect price to rise. Sellers enter when they expect price to fall. The side with stronger conviction temporarily controls the direction.";
  } else if (lower.includes("candlestick")) {
    sections.definition = "Candlesticks represent price movement during a fixed time period.";
    sections.explanation = "Each candle shows open, high, low, and close prices which reveal market sentiment and momentum.";
  } else if (lower.includes("support") || lower.includes("resistance")) {
    sections.definition = "Support is where buyers stop price from falling and resistance is where sellers stop price from rising.";
    sections.explanation = "These levels form because traders repeatedly react to the same price zones.";
  } else if (lower.includes("structure")) {
    sections.definition = "Market structure describes the sequence of highs and lows that form trends.";
    sections.explanation = "Uptrends form Higher Highs and Higher Lows. Downtrends form Lower Highs and Lower Lows.";
  } else if (lower.includes("liquidity")) {
    sections.definition = "Liquidity represents areas where many stop losses and pending orders exist.";
    sections.explanation = "Large institutions often move price toward liquidity zones before reversing.";
  } else if (lower.includes("order block")) {
    sections.definition = "Order blocks represent institutional buying or selling zones.";
    sections.explanation = "These zones form where large traders accumulate positions before a strong price move.";
  } else if (lower.includes("fvg") || lower.includes("fair value")) {
    sections.definition = "Fair Value Gap represents imbalance between buyers and sellers.";
    sections.explanation = "Price often returns to these gaps to rebalance the market before continuing.";
  } else if (lower.includes("risk")) {
    sections.definition = "Risk management protects trading capital.";
    sections.explanation = "Professional traders risk a small percentage of capital per trade to survive losing streaks.";
  } else if (lower.includes("psychology")) {
    sections.definition = "Trading psychology refers to emotional discipline during trading.";
    sections.explanation = "Fear and greed often cause traders to make irrational decisions.";
  } else {
    sections.definition = `${title} is an important concept used to understand market behaviour.`;
    sections.explanation = `Traders study ${title} to improve their understanding of price action and trading decisions.`;
  }

  sections.market = `In real markets such as NIFTY, BANKNIFTY, Forex or stocks, ${title} can be observed repeatedly on charts. Studying historical charts helps traders recognise this behaviour.`;

  sections.professional = `Professional traders analyse ${title} together with market structure, liquidity and risk management before taking trades.`;

  sections.example = `Open a chart and try to find examples of ${title}. Notice how price behaves before and after the concept appears.`;

  sections.questions = `1️⃣ What does "${title}" mean in simple terms?
2️⃣ Where can you see ${title} on a price chart?
3️⃣ How could this concept help you make a trading decision?`;

  return `DEFINITION
${sections.definition}

CONCEPT EXPLANATION
${sections.explanation}

REAL MARKET LOGIC
${sections.market}

PROFESSIONAL USAGE
${sections.professional}

EXAMPLE
${sections.example}

THINKING QUESTIONS
${sections.questions}

STUDY TASK
Open a live chart and mark areas where ${title} appears. Write down your observations.`;
};

const lessonContent = {
"What is the Market?":`The market is an auction between buyers and sellers.

Buyers push price upward because they are willing to buy at higher prices.
Sellers push price downward because they are willing to sell at lower prices.

Price moves because of imbalance between buying pressure and selling pressure.

Example:
If buyers are stronger → price goes up.
If sellers are stronger → price goes down.

This simple principle forms the foundation of all trading strategies including Smart Money Concepts.` ,

"Buyers vs Sellers":`Every movement in the market happens because buyers and sellers interact.

Buyers believe price will increase so they are willing to purchase.
Sellers believe price will decrease so they are willing to sell.

When buyers dominate the market, bullish candles appear.
When sellers dominate the market, bearish candles appear.

Understanding this battle helps traders read price action instead of relying only on indicators.` ,

"Candlestick Basics":`Candlesticks represent price movement during a specific time period.

Each candlestick shows four important values:
Open – price where the candle started
High – highest traded price
Low – lowest traded price
Close – final price of that time period

A bullish candle closes above the open.
A bearish candle closes below the open.

Candlesticks help traders understand market sentiment and momentum.` ,

"Support and Resistance":`Support is a price level where buyers are strong enough to stop price from falling.
Resistance is a level where sellers are strong enough to stop price from rising.

Support acts like a floor.
Resistance acts like a ceiling.

When support breaks it often becomes resistance.
When resistance breaks it often becomes support.

Professional traders use these areas to identify potential entry and exit zones.`
};

const defaultLessons = lessonTitles.map((title, i) => ({
  day: i + 1,
  title,
  blocks: [
    {
      type: "text",
      content: generateLessonContent(title)
    }
  ],
  realMarket: `Observe ${title} on real charts such as NIFTY or BANKNIFTY. Mark the areas where this concept appears and study how price reacts around those zones.`,
  proUsage: `Professional traders combine ${title} with market structure, liquidity and risk management to improve trading decisions.`,
  quiz: {
    question: `Which statement best describes ${title}?`,
    options: ["Important trading concept", "Random price movement", "Indicator signal"],
    answer: 0
  }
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
DASHBOARD
===================================================== */

function Dashboard({ progress }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Learning Dashboard</h2>

      <Card>
        <CardContent className="p-6">
          <p className="text-sm mb-2">Course Progress</p>
          <Progress value={progress} />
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
  const [selected, setSelected] = useState(null);

  return (
    <Card>
      <CardContent className="p-8 space-y-6">

        <div className="flex justify-between">
          <h2 className="text-2xl font-bold">Day {lesson.day}: {lesson.title}</h2>

          <button onClick={edit} className="flex gap-2 border px-3 py-1 rounded">
            <Edit size={14}/> Edit
          </button>
        </div>

        {/* Lesson Blocks */}
        {(lesson.blocks || []).map((b, i) => {
          if (b.type === "text") {
            return (
              <p key={i} className="text-gray-700 whitespace-pre-line">
                {b.content}
              </p>
            );
          }

          if (b.type === "image") {
            return (
              <img key={i} src={b.content} className="rounded-xl" />
            );
          }

          return null;
        })}

        {/* Quiz */}
        {lesson.quiz && (
          <div className="space-y-3">
            <h3 className="font-semibold flex gap-2 items-center">
              <Brain size={16}/> Lesson Quiz
            </h3>

            <p>{lesson.quiz.question}</p>

            {lesson.quiz.options.map((o, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className="block border p-2 rounded w-full text-left"
              >
                {o}
              </button>
            ))}

            {selected !== null && (
              <p className="text-sm">
                {selected === lesson.quiz.answer ? "Correct" : "Incorrect"}
              </p>
            )}
          </div>
        )}

        <div>
          <h3 className="font-semibold">Real Market Example</h3>
          <p>{lesson.realMarket}</p>
        </div>

        <div>
          <h3 className="font-semibold">Professional Usage</h3>
          <p>{lesson.proUsage}</p>
        </div>

      </CardContent>
    </Card>
  );
}

/* =====================================================
LESSON BUILDER
===================================================== */

function LessonEditor({ lesson, save }) {
  const [data, setData] = useState({
    ...lesson,
    blocks: lesson.blocks || []
  });

  const updateBlock = (index, value) => {
    const blocks = [...data.blocks];
    blocks[index].content = value;
    setData({ ...data, blocks });
  };

  const changeType = (index, type) => {
    const blocks = [...data.blocks];
    blocks[index].type = type;
    setData({ ...data, blocks });
  };

  const addBlock = (type) => {
    setData({
      ...data,
      blocks: [...data.blocks, { type, content: "" }]
    });
  };

  const removeBlock = (index) => {
    const blocks = data.blocks.filter((_, i) => i !== index);
    setData({ ...data, blocks });
  };

  const moveBlock = (index, dir) => {
    const blocks = [...data.blocks];
    const newIndex = index + dir;

    if (newIndex < 0 || newIndex >= blocks.length) return;

    const temp = blocks[index];
    blocks[index] = blocks[newIndex];
    blocks[newIndex] = temp;

    setData({ ...data, blocks });
  };

  return (
    <Card>
      <CardContent className="p-8 space-y-6">

        <h2 className="text-2xl font-bold">Visual Lesson Builder</h2>

        {data.blocks.map((b, i) => (
          <div key={i} className="border rounded p-4 space-y-3 bg-gray-50">

            <div className="flex justify-between items-center">
              <select
                value={b.type}
                onChange={(e) => changeType(i, e.target.value)}
                className="border p-1 rounded"
              >
                <option value="text">Text</option>
                <option value="image">Image</option>
                <option value="chart">Chart Placeholder</option>
                <option value="quiz">Quiz Question</option>
              </select>

              <div className="flex gap-2">
                <button onClick={() => moveBlock(i, -1)} className="text-sm border px-2">↑</button>
                <button onClick={() => moveBlock(i, 1)} className="text-sm border px-2">↓</button>
                <button onClick={() => removeBlock(i)} className="text-sm border px-2">✕</button>
              </div>
            </div>

            {b.type === "text" && (
              <textarea
                className="border p-2 rounded w-full"
                placeholder="Write lesson explanation"
                value={b.content}
                onChange={(e) => updateBlock(i, e.target.value)}
              />
            )}

            {b.type === "image" && (
              <input
                className="border p-2 rounded w-full"
                placeholder="Paste image URL"
                value={b.content}
                onChange={(e) => updateBlock(i, e.target.value)}
              />
            )}

            {b.type === "chart" && (
              <input
                className="border p-2 rounded w-full"
                placeholder="TradingView symbol (example: NSE:NIFTY)"
                value={b.content}
                onChange={(e) => updateBlock(i, e.target.value)}
              />
            )}

            {b.type === "quiz" && (
              <textarea
                className="border p-2 rounded w-full"
                placeholder="Quiz question"
                value={b.content}
                onChange={(e) => updateBlock(i, e.target.value)}
              />
            )}
          </div>
        ))}

        <div className="flex gap-3">
          <button onClick={() => addBlock("text")} className="border px-3 py-1 rounded">+ Text</button>
          <button onClick={() => addBlock("image")} className="border px-3 py-1 rounded">+ Image</button>
          <button onClick={() => addBlock("chart")} className="border px-3 py-1 rounded">+ Chart</button>
          <button onClick={() => addBlock("quiz")} className="border px-3 py-1 rounded">+ Quiz</button>
        </div>

        <textarea
          className="border p-2 rounded w-full"
          value={data.realMarket}
          onChange={(e) => setData({ ...data, realMarket: e.target.value })}
          placeholder="Real market example"
        />

        <textarea
          className="border p-2 rounded w-full"
          value={data.proUsage}
          onChange={(e) => setData({ ...data, proUsage: e.target.value })}
          placeholder="Professional usage"
        />

        <button
          onClick={() => save(data)}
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

function TradingJournal() {
  const [entry, setEntry] = useState({ market: "", result: "" });
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("trades");
    if (saved) setTrades(JSON.parse(saved));
  }, []);

  const save = () => {
    const updated = [...trades, entry];
    setTrades(updated);
    localStorage.setItem("trades", JSON.stringify(updated));
    setEntry({ market: "", result: "" });
  };

  return (
    <Card>
      <CardContent className="p-8 space-y-4">
        <h2 className="text-2xl font-bold">Trading Journal</h2>

        <input
          className="border p-2 rounded w-full"
          placeholder="Market"
          value={entry.market}
          onChange={(e) => setEntry({ ...entry, market: e.target.value })}
        />

        <input
          className="border p-2 rounded w-full"
          placeholder="Result"
          value={entry.result}
          onChange={(e) => setEntry({ ...entry, result: e.target.value })}
        />

        <button
          onClick={save}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Save Trade
        </button>

        {trades.map((t, i) => (
          <div key={i} className="border p-2 rounded">
            {t.market} — {t.result}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/* =====================================================
PERFORMANCE
===================================================== */

function Performance() {
  return (
    <Card>
      <CardContent className="p-8">
        <h2 className="text-2xl font-bold">Performance Dashboard</h2>
        <p className="text-gray-600">Analytics such as win rate, R:R and profit will appear here.</p>
      </CardContent>
    </Card>
  );
}

/* =====================================================
MAIN PLATFORM
===================================================== */

export default function TradingAcademyPlatform() {

  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  const [lessons, setLessons] = useState(() => {
    const saved = localStorage.getItem("lessons");
    return saved ? JSON.parse(saved) : defaultLessons;
  });

  const [lesson, setLesson] = useState(null);

  const progress = 20;

  const saveLesson = (data) => {
    const updated = lessons.map((l) => (l.day === data.day ? data : l));

    setLessons(updated);

    localStorage.setItem("lessons", JSON.stringify(updated));

    setLesson(data);

    setPage("lessonView");
  };

  if (!user) return <Login setUser={setUser} />;

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto grid grid-cols-5 gap-6">

        <div className="bg-white rounded-2xl p-4 shadow space-y-3 h-fit">

          <div className="flex items-center gap-2 mb-2">
            <User size={16}/> {user}
          </div>

          <button onClick={() => setPage("dashboard")} className="flex gap-2"><Home size={16}/> Dashboard</button>

          <button onClick={() => setPage("lessons")} className="flex gap-2"><BookOpen size={16}/> Lessons</button>

          <button onClick={() => setPage("practice")} className="flex gap-2"><BookOpen size={16}/> Lessons</button>

          <button onClick={() => setPage("journal")} className="flex gap-2"><NotebookPen size={16}/> Trading Journal</button>

          <button onClick={() => setPage("performance")} className="flex gap-2"><BarChart3 size={16}/> Performance</button>

        </div>

        <div className="col-span-4 space-y-6">

          {page === "dashboard" && <Dashboard progress={progress} />}

          {page === "lessons" && (
            <LessonList
              lessons={lessons}
              selectLesson={(l) => {
                setLesson(l);
                setPage("lessonView");
              }}
            />
          )}

          {page === "lessonView" && lesson && (
            <LessonPage lesson={lesson} edit={() => setPage("editLesson")} />
          )}

          {page === "editLesson" && lesson && (
            <LessonEditor lesson={lesson} save={saveLesson} />
          )}

          {page === "journal" && <TradingJournal />}

          {page === "performance" && <Performance />}

        </div>

      </div>

    </div>

  );
}
