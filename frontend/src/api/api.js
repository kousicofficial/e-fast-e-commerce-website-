const BASE_URL = "http://localhost:5000";

// --- Auth ---
export async function registerUser(data) {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Registration failed");
  }
  return res.json();
}

export async function loginUser(data) {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  let result;
  try {
    result = await res.json();
  } catch (err) {
    const text = await res.text();
    throw new Error(`Server returned non-JSON: ${text}`);
  }

  if (!res.ok) {
    throw new Error(result.error || "Login failed");
  }

  return result;
}

// --- Users ---
export async function getUserProfile(id) {
  const res = await fetch(`${BASE_URL}/api/users/${id}`);
  if (!res.ok) throw new Error("Failed to fetch user profile");
  return res.json();
}

export async function updateUserProfile(id, payload) {
  const res = await fetch(`${BASE_URL}/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update user profile");
  return res.json();
}

// --- Orders ---
export const placeOrder = async (orderData) => {
  try {
    const res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Order API error:", res.status, errorText);
      return null;
    }

    return await res.json();
  } catch (err) {
    console.error("Place order error:", err);
    return null;
  }
};

export async function getOrders(userId) {
  const res = await fetch(`${BASE_URL}/api/orders/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
}
