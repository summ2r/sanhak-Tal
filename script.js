// 터치디자이너 서버 주소 (로컬 테스트용)
const socket = new WebSocket('ws://localhost:9999');

const inputField = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// 전송 함수
function sendKeyword() {
    const keyword = inputField.value.trim();
    
    if (keyword !== "" && socket.readyState === WebSocket.OPEN) {
        socket.send(keyword); // 터치디자이너로 텍스트 전송
        console.log("전송된 키워드:", keyword);
        
        // 입력창 비우기 및 효과
        inputField.value = "";
        alert("당신의 불안이 괴물의 형상으로 기록됩니다.");
    } else {
        console.error("터치디자이너 연결을 확인하거나 키워드를 입력하세요.");
    }
}

// 버튼 클릭 이벤트
sendBtn.addEventListener('click', sendKeyword);

// 엔터키 이벤트
inputField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendKeyword();
    }
});