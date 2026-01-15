import { useEffect, useState } from "react";

type Product = {
  index: number;
  name: string;
  price: number;
  current: number;
  limit: number;
  image: string | null;
};

export default function Home() {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.zeri.pics")
      .then((res) => res.json())
      .then((res) => {
        const items: Product[] = res.content;

        const available = items
          .filter((i) => i.current < i.limit)
          .sort((a, b) => a.index - b.index);

        const soldOut = items.filter((i) => i.current >= i.limit);

        setData([...available, ...soldOut]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <h2>상품을 불러오는 중...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 20 }}>공동구매 상품</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: 16,
        }}
      >
        {data.map((item) => {
          const isSoldOut = item.current >= item.limit;

          return (
            <div
              key={item.index}
              style={{
                border: "1px solid #ddd",
                borderRadius: 8,
                padding: 12,
                opacity: isSoldOut ? 0.5 : 1,
                position: "relative",
              }}
            >
              {/* Image placeholder */}
              <div
                style={{
                  height: 120,
                  background: "#f2f2f2",
                  borderRadius: 6,
                  marginBottom: 8,
                }}
              />

              {isSoldOut && (
                <div
                  style={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    background: "#ff4d4f",
                    color: "#fff",
                    padding: "2px 6px",
                    fontSize: 12,
                    borderRadius: 4,
                  }}
                >
                  품절
                </div>
              )}

              <div style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>
                가격: {item.price.toLocaleString()}원
              </div>
              <div style={{ fontSize: 12, color: "#666" }}>
                {item.current} / {item.limit}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
