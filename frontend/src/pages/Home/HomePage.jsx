import React, { useRef, useState } from "react";
import "./HomePage.css";
import {
  FaCamera,
  FaSearch,
  FaEllipsisV,
  FaCommentDots,
  FaTrash,
  FaSmile,
  FaPaperclip,
  FaMicrophone,
} from "react-icons/fa";

function HomePage() {
  const [chats, setChats] = useState([
    { id: 1, name: "Self (You)", message: "+91 9729292803", time: "9:29 am" },
    { id: 2, name: "David Warner", message: "📹 Video", time: "9:32 am" },
    { id: 3, name: "Sourav Ganguly", message: "Ok", time: "9:39 am" },
    { id: 4, name: "Ricky", message: "📹 Video", time: "9:44 am" },
    { id: 5, name: "Tony", message: "🎤 Audio", time: "" },
  ]);

  const contacts = ["Self (You)", "David Warner", "Sourav Ganguly", "Ricky", "Tony"];

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const audioRef = useRef(null);

  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [selectedContact, setSelectedContact] = useState("Self (You)");
  const [activeChat, setActiveChat] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  // Search states
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Emoji picker visibility
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Voice recording
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);

  // Open Camera
  const handleCameraClick = async () => {
    try {
      setShowCamera(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      videoRef.current.srcObject = stream;
    } catch {
      alert("Camera permission denied");
    }
  };

  // Capture Photo
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    setCapturedImage(canvas.toDataURL("image/png"));
  };

  // Save captured image to chat
  const saveToChat = () => {
    const newMsg = {
      id: Date.now(),
      name: selectedContact,
      message: capturedImage,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isImage: true,
    };

    setChats([newMsg, ...chats]);
    setCapturedImage(null);
    closeCamera();
    setActiveChat({ name: selectedContact });
  };

  // Delete a message
  const deleteMessage = (id) => {
    setChats(chats.filter((chat) => chat.id !== id));
  };

  // Close Camera
  const closeCamera = () => {
    const stream = videoRef.current?.srcObject;
    if (stream) stream.getTracks().forEach((track) => track.stop());
    setShowCamera(false);
    setCapturedImage(null);
  };

  // Send text message
  const sendTextMessage = (msgContent = newMessage, isImage = false, isFile = false, isAudio = false) => {
    if (!msgContent.trim() || !activeChat) return;

    const msg = {
      id: Date.now(),
      name: activeChat.name,
      message: msgContent,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isImage,
      isFile,
      isAudio,
    };

    setChats([msg, ...chats]);
    setNewMessage("");
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      sendTextMessage(reader.result, false, true);
    };
    reader.readAsDataURL(file);
  };

  // Emoji insert
  const addEmoji = (emoji) => {
    setNewMessage((prev) => prev + emoji);
    setShowEmojiPicker(false);
  };

  // Voice recording
  const startRecording = async () => {
    if (recording) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);
      setAudioChunks([]);

      recorder.ondataavailable = (e) => {
        setAudioChunks((prev) => [...prev, e.data]);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: "audio/mp3" });
        const url = URL.createObjectURL(audioBlob);
        sendTextMessage(url, false, false, true);
      };

      recorder.start();
      setRecording(true);
    } catch (err) {
      alert("Microphone access denied");
    }
  };

  const stopRecording = () => {
    if (!mediaRecorder) return;
    mediaRecorder.stop();
    setRecording(false);
  };

  return (
    <div className="app">
      {/* Left Pane: Chat List */}
      <div className="chat-list-pane">
        <div className="header">
          <h2>WhatsApp</h2>
          <div className="icons">
            <FaCamera onClick={handleCameraClick} />
            <FaSearch onClick={() => setIsSearching((prev) => !prev)} />
            <FaEllipsisV />
          </div>
        </div>

        {/* Search Input */}
        {isSearching && (
          <input
            type="text"
            className="search-input"
            placeholder="Search chats"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        )}

        <div className="chat-list">
          {chats
            .filter(chat => chat.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((chat) => (
              <div
                className="chat-item"
                key={chat.id}
                onClick={() => setActiveChat({ name: chat.name })}
              >
                <div className="avatar"></div>
                <div className="chat-info">
                  <div className="chat-top">
                    <h4>{chat.name}</h4>
                    <span className="time">{chat.time}</span>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <button className="fab" onClick={handleCameraClick}>
          <FaCommentDots />
        </button>
      </div>

      {/* Right Pane: Chatbox */}
      {activeChat && (
        <div className="chatbox">
          <div className="chatbox-header">
            <h3>{activeChat.name}</h3>
            <FaEllipsisV />
          </div>
          <div className="chatbox-messages">
            {chats
              .filter((c) => c.name === activeChat.name)
              .map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${msg.isImage ? "image-msg" : ""}`}
                >
                  {msg.isImage && <img src={msg.message} alt="sent" className="chat-image" />}
                  {msg.isFile && (
                    <a href={msg.message} download className="file-link">
                      Download File
                    </a>
                  )}
                  {msg.isAudio && <audio controls src={msg.message} ref={audioRef} />}
                  {!msg.isImage && !msg.isFile && !msg.isAudio && <p>{msg.message}</p>}
                  <span className="time">{msg.time}</span>
                  <FaTrash className="delete-icon" onClick={() => deleteMessage(msg.id)} />
                </div>
              ))}
          </div>

          <div className="chatbox-input">
            <button onClick={() => setShowEmojiPicker((prev) => !prev)}>
              <FaSmile />
            </button>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message"
              onKeyDown={(e) => e.key === "Enter" && sendTextMessage()}
            />
            <input type="file" id="file-upload" style={{ display: "none" }} onChange={handleFileUpload} />
            <button onClick={() => document.getElementById("file-upload").click()}>
              <FaPaperclip />
            </button>
            {recording ? (
              <button onClick={stopRecording} style={{ background: "red" }}>
                Stop
              </button>
            ) : (
              <button onClick={startRecording}>
                <FaMicrophone />
              </button>
            )}
            <button onClick={() => sendTextMessage()}>Send</button>
          </div>

          {showEmojiPicker && (
            <div className="emoji-picker">
              {["😀","😂","😍","🥰","😎","👍","🙏","🎉","😢","😡"].map((e, i) => (
                <span key={i} onClick={() => addEmoji(e)} className="emoji">
                  {e}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Camera Section */}
      {showCamera && (
        <div className="camera-box">
          {!capturedImage ? (
            <>
              <video ref={videoRef} autoPlay playsInline className="small-video" />
              <canvas ref={canvasRef} style={{ display: "none" }} />
              <div className="camera-buttons">
                <button onClick={capturePhoto}>Capture</button>
                <button onClick={closeCamera}>Close</button>
              </div>
            </>
          ) : (
            <>
              <img src={capturedImage} alt="preview" className="small-video" />
              <select
                className="contact-select"
                value={selectedContact}
                onChange={(e) => setSelectedContact(e.target.value)}
              >
                {contacts.map((contact, i) => (
                  <option key={i}>{contact}</option>
                ))}
              </select>
              <div className="camera-buttons">
                <button onClick={saveToChat}>Send</button>
                <button onClick={() => setCapturedImage(null)}>Retake</button>
              </div>
            </>
          )}
        </div>
        
      )}
       {/* CALL MODAL */}
      {/* {callActive && (
        <div className="call-modal">
          <div className="call-box">
            <h3>
              {callType === "video" ? "Video Call" : "Voice Call"} with {activeChat?.name}</h3>

            {callType === "video" && (
              <video ref={callVideoRef} autoPlay playsInline className="call-video" />
            )}
            {callType === "voice" && <p>Calling...</p>}
            <button className="end-call-btn" onClick={endCall}>End Call</button>
          </div>
        </div>
      )} */}
    </div>
  );
}

export default HomePage;
