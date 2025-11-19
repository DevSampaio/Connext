import React, {useState, useEffect, useRef}from "react";
import './ChatWindow.css';
import EmojiPicker from "emoji-picker-react";
import MessageItem from '../components/MessageItem';
import SearchIcon from '@mui/icons-material/Search';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';
import CloseIcon from '@mui/icons-material/Close';
import SendIcon from '@mui/icons-material/Send';
import MicIcon from '@mui/icons-material/Mic';
import Api from "../Api";

export default ({user,data}) => {

  const body = useRef();

  let recognition = null;
  let speechRecognition = window.speechRecognition || window.webkitSpeechRecognition;
  if(speechRecognition !== undefined){
    recognition = new speechRecognition();
  }

  const [emojiOpen, setEmojiOpen] = useState(false);
  const [text, setText] = useState('');
  const [listening, setListening] = useState(false);
  const [list,setList] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setList([]);
    let unsub = Api.onChatContent(data.chatId, setList, setUsers);
    return unsub;
  },[data.chatId]);

  useEffect(() => {
    if(body.current.srollHeight > body.current.offsetHeight){
      body.current.scrollTop = body.current.scrollHeight - body.current.offsetHeight;
    }
  },[list]);

  const handleEmojiClick = (emojiObject, e) => {
    setText( text + emojiObject.emoji);
  }

  const handleOpenEmoji = () => {
    setEmojiOpen(true);
  }

  const handleCloseEmoji = () => {
    setEmojiOpen(false);
  }

  const handleMicClick = () => {
    if(recognition !== null){
      recognition.onstart = () => {
        setListening(true);
      }
      recognition.onend = () => {
        setListening(false);
      }
      recognition.onresult = (e) => {
        setText(e.results[0][0].transcript);
      }

      recognition.start();
    }
  }

  const handleInputKeyUp = (e) => {
    if(e.keyCode == 13){ 
      handleSendClick();
    }
  }

  const handleSendClick = () => {
    if(text !== ''){
      Api.sendMessage(data,user.id,'text',text,users);
      setText('');
      setEmojiOpen(false)
    }
  }

  return(
    <div className="chatWindow">
      <div className="chatWindow--header">

        <div className="chatWindow--headerinfo">
          <img className="chatWindow--avatar" src={data.image}/>
          <div className="chatWindow--name">{data.title}</div>
        </div>

        <div className="chatWindow--headerbuttons">
          <div className="chatWindow--btn">
            <SearchIcon style={{color:'#919191'}}/>
          </div>

          <div className="chatWindow--btn">
            <AttachFileIcon style={{color:'#919191'}}/>
          </div>

          <div className="chatWindow--btn">
            <MoreVertIcon style={{color:'#919191'}}/>
          </div>
        </div>

      </div>

      <div ref={body} className="chatWindow--body">
        {list.map((item,key) => (
          <MessageItem
          key={key}
          data={item}
          user={user}/>
          
        ))}
      </div>

      <div className="chatWindow--emojiarea" style={{height: emojiOpen ? '220px' : '0px'}}>
        <EmojiPicker
        onEmojiClick={handleEmojiClick}
          searchDisabled
          defaultSkinTone
        />
      </div>

      <div className="chatWindow--footer">

        <div className="chatWindow--pre">

          <div className="chatWindow--btn" onClick={handleCloseEmoji} style={{width:emojiOpen?40:0}}>
            <CloseIcon style={{color:'#919191'}}/>
          </div>

          <div className="chatWindow--btn" onClick={handleOpenEmoji}>
            <SentimentVerySatisfiedIcon style={{color: emojiOpen ? '#009688' : '#919191'}}/>
          </div>

        </div>
        <div className="chatWindow--inputarea">
          <input className="chatWindow--input" type="text" placeholder="Digite uma mensagem" value={text} onChange={e=>setText(e.target.value)} onKeyUp={handleInputKeyUp}/>
        </div>
        <div className="chatWindow--pos">

          {text === '' && 
          <div className="chatWindow--btn" onClick={handleMicClick}>
            <MicIcon style={{color: listening ? '#126ECE' : '#919191'}}/>
          </div>
          } 
          {text !== '' && 
          <div className="chatWindow--btn" onClick={handleSendClick}>
            <SendIcon style={{color:'#919191'}}/>
          </div>
          }

        </div>

      </div>
    </div>
  )
}