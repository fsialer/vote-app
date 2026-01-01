import getEnvVar from "../utils/GetEnvironment";

const useWebSocket = (id: string) => {
    const websocketUrl = `${getEnvVar("VITE_API_URL_WS")}?poolId=${id}`;
    console.log("Connecting to WebSocket:", websocketUrl);  // Verifica la URL generada
    const ws = new WebSocket(websocketUrl);
    ws.onopen = () => {
        console.log("WebSocket connected!");
    };

    ws.onmessage = (event) => {
        console.log("Message received:", event.data);
    };

    ws.onerror = (error) => {
        console.error("WebSocket error:", error);
    };

    ws.onclose = () => {
        console.log("WebSocket closed!");
    };

    return ws;
}

export default useWebSocket;