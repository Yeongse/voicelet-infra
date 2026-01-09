"use client"

import { useEffect, useState } from "react";

export default function ForCSRequest() {
  const [isSuccessForCS, setIsSuccessForCS] = useState(false);

  useEffect(() => {
    const cSRequest = async () => {
      try {
        const res = await fetch("https://<domain_name>/api/health");
        const data = await res.json();
        setIsSuccessForCS(data.success);
      } catch (err) {
        alert(err);
        setIsSuccessForCS(false);
      }
    };

    cSRequest();
  }, []);

  return (
    <p>
      {isSuccessForCS ? "クライアントサイド通信成功" : "クライアントサイド通信失敗"}
    </p>
  );
}
