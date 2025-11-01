"use client";
import React, { useEffect } from "react";
import { useApi } from "../../hooks/useApi";

const Dashboard = () => {
  const {
    data: users,
    error: userError,
    loading: userLoading,
    fetchData: fetchUsers,
  } = useApi();

  const {
    data: pulseData,
    error: pulseError,
    loading: pulseLoading,
    fetchData: fetchPulseData,
  } = useApi();

  useEffect(() => {
    fetchUsers("http://localhost:3001/api/users");
    fetchPulseData("http://localhost:3001/api/pulseData");
  }, []);

  if (userLoading || pulseLoading)
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        Loading...
      </div>
    );

  if (userError || pulseError)
    return (
      <div className="text-red-500">
        Error: {userError?.message || ""} {pulseError?.message || ""}
      </div>
    );
  console.log("Users:", users);

  return (
    <div className="h-screen max-w-6xl p-8 mx-auto overflow-y-auto">
      <h1 className="mb-8 text-3xl font-bold">後台管理系統</h1>

      {/* 用戶資料 */}
      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold">用戶資料</h2>
        <div className="block overflow-x-auto overflow-y-auto max-h-[400px] border border-gray-300 rounded-md shadow">
          <table className="w-full table-auto">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border">ID</th>
                <th className="px-4 py-2 border">時間</th>
                <th className="px-4 py-2 border">姓名</th>
                <th className="px-4 py-2 border">健康</th>
                <th className="px-4 py-2 border">愛情</th>
                <th className="px-4 py-2 border">工作</th>
                <th className="px-4 py-2 border">遊戲</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user: any) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border">{user.id}</td>
                  <td className="px-4 py-2 border">{user.createTime}</td>
                  <td className="px-4 py-2 border">{user.name_c}</td>
                  <td className="px-4 py-2 border">{user.Health}</td>
                  <td className="px-4 py-2 border">{user.Love}</td>
                  <td className="px-4 py-2 border">{user.Work}</td>
                  <td className="px-4 py-2 border">{user.Games}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 脈搏資料 */}
      <section>
        <h2 className="mb-4 text-2xl font-semibold">脈搏資料</h2>
        <div className="block overflow-x-auto overflow-y-auto max-h-[300px] border border-gray-300 rounded-md shadow">
          <table className="w-full table-auto">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border">ID</th>
                <th className="px-4 py-2 border">用戶ID</th>
                <th className="px-4 py-2 border">脈搏 (bpm)</th>
                <th className="px-4 py-2 border">時間</th>
              </tr>
            </thead>
            <tbody>
              {pulseData?.map((pulse: any) => (
                <tr key={pulse.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border">{pulse.id}</td>
                  <td className="px-4 py-2 border">{pulse.userId}</td>
                  <td className="px-4 py-2 border">{pulse.bpm}</td>
                  <td className="px-4 py-2 border">
                    {new Date(pulse.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
