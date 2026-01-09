import ForCSRequest from "@/components/ForCSRequest";

export default async function Top() {
  let isSuccessForSS = false;

  try {
    const res = await fetch("http://127.0.0.1:8000/api/health", {
      cache: "no-store",
    });
    const data = await res.json();
    isSuccessForSS = data.success;
  } catch (err) {
    console.log(err);
  }

  return (
    <>
      <p>
        {isSuccessForSS ? "サーバーサイド通信成功" : "サーバーサイド通信失敗"}
      </p>
      <ForCSRequest />
    </>
  );
}
