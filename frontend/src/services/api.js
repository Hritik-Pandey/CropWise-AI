const API_URL = process.env.REACT_APP_API_URL;

export const predictCrops = async (formData) => {
  try {
    const response = await fetch(`${API_URL}/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error("Server response error");
    }

    return await response.json();

  } catch (error) {
    throw new Error("Backend connection error");
  }
};