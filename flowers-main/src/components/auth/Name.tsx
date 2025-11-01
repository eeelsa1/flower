"use client";
import { FormEvent, useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { WS_URL, API_URL } from "../../config/config";

const LoginForm = () => {
  const router = useRouter();
  const [userData, setUserData] = useState({ name: "" });
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [imageVisible, setImageVisible] = useState(false);
  const [ierror, setError] = useState("");
  const [text, setText] = useState([
    "每個人的生命旅程都如花一般獨特而短暫。",
    "花期不同，有些盛開於春，有些凋謝於冬；",
    "每一片花瓣，都承載著你的人生抉擇與故事。",
    "",
    "在愛情中追尋的甜蜜",
    "在事業中奮鬥的光輝",
    "在生活中面對的起伏",
    "這些細碎而珍貴的片段，編織出專屬於你的色彩。",
  ]);

  // 提交表單處理
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (userData.name.trim() === "") {
      setError("請輸入名字");
      return;
    }

    setError("");

    try {
      //TODO:本機測試 用localhost ; 正式上線用 電腦ip
      const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name_c: userData.name }),
      });

      if (!response.ok) {
        throw new Error("伺服器回傳錯誤");
      }

      const data = await response.json();

      if (data && data.userId) {
        console.log("id", data.userId);

        const targetPage = `/quiz?name=${encodeURIComponent(
          userData.name
        )}&id=${data.userId}`;
        router.push(targetPage);

        socket?.send(
          JSON.stringify({
            type: "PAGE_CHANGE",
            page: targetPage,
          })
        );
      } else {
        setError("伺服器未回傳有效用戶ID");
      }
    } catch (err) {
      setError("發生錯誤，請稍後再試");
      console.error("Error fetching data:", err);
    }
  };

  // WebSocket 初始化
  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    ws.onopen = () => {
      console.log("WebSocket connected");
      setSocket(ws);
    };
    ws.onmessage = (event) => {
      console.log("Message from server:", event.data);
      const data = JSON.parse(event.data);
      if (data.type === "PAGE_CHANGE") {
        router.push(data.page);
      }
    };
    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    return () => {
      ws.close();
    };
  }, [router]);

  // 定時顯示文字和圖片
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setText([
        "請跟隨內心的聲音，回答關於自我與人生的提問。",
        "",
        "你的選擇將成為一道生命的旋律",
        "譜寫光的樂章，孕育出一朵只屬於你的 生命花。",
        "",
        "綻放吧，讓生命的光芒訴說屬於你的故事。",
      ]);
    }, 5000);

    const timer2 = setTimeout(() => {
      setText([
        "現在",
        "你準備好進入這趟旅程了嗎？",
        "",
        "",
        "請對著麥克風說出「我準備好了」並按下「開始挑戰」",
      ]);
      setImageVisible(true);
    }, 10000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <>
      {/* 小螢幕畫面 (< 1000px) */}
      <div
        className="fixed inset-0 flex items-center justify-center bg-center bg-cover lg:hidden"
        style={{ backgroundImage: "url('/ipad_bg.png')" }}
      >
        <div className="rounded-[28px] border-[5.919px] border-[#FFD0F9] bg-gradient-to-br from-[rgba(255,236,236,0.50)] via-[rgba(255,255,255,0.50)] to-[rgba(229,197,247,0.50)] shadow-lg backdrop-blur-md p-6">
          <h2 className="mb-6 text-2xl font-semibold text-gray-800">
            大家叫我
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">暱稱</label>
              <input
                type="text"
                name="name"
                value={userData.name}
                onChange={(e) =>
                  setUserData({ ...userData, name: e.target.value })
                }
                className="w-full px-4 py-2 transition-all border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                placeholder="請輸入您的名字"
                required
              />
            </div>
            {ierror && <p className="mt-2 text-red-500">{ierror}</p>}
            <button
              type="submit"
              className="w-full py-2 mt-6 text-white transition-transform bg-purple-600 rounded-lg shadow-md hover:bg-purple-700 hover:scale-105 active:scale-95"
            >
              開始挑戰
            </button>
          </form>
        </div>
      </div>

      {/* 大螢幕畫面 (>= 1000px) */}
      <div
        className="items-center justify-center hidden w-screen h-screen text-white bg-center bg-no-repeat bg-cover lg:flex"
        style={{ backgroundImage: "url('/cp_bg.png')" }}
      >
        <div className="relative w-[1328px] h-[602px] rounded-[20px] shadow-2xl flex items-center justify-center">
          <div className="absolute inset-0 rounded-[20px] bg-[linear-gradient(45deg,#E8E8E8_0%,#FFFFFF_54%,#DDDDDD_100%)] opacity-30 backdrop-blur-2xl z-0"></div>
          <div
            className="absolute inset-0 rounded-[20px] opacity-30 p-[12px] z-10"
            style={{
              border: "12px solid transparent",
              borderImageSource:
                "linear-gradient(45deg, #EAEAEA, #FFFFFF, #D9D9D9)",
              borderImageSlice: 0,
            }}
          ></div>
          <div className="relative z-20 text-black text-[36px] font-black font-['Noto Serif TC'] text-center flex justify-center flex-col space-y-4 opacity-100">
            {text.map((line, index) =>
              line === "" ? <br key={index} /> : <p key={index}>{line}</p>
            )}
            {/* {imageVisible && (
              <div className="flex justify-center">
                <Image
                  src="/record.png"
                  width={400}
                  height={200}
                  alt="record.png"
                />
              </div>
            )} */}
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
