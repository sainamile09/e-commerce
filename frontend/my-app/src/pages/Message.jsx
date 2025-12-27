import React,{useEffect,useState,useRef} from 'react'
import {io} from 'socket.io-client'

const Message = () => {
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState([])
    const socketRef = useRef(null)
    const [connected, setConnected] = useState(false)

    useEffect(()=>{
        // Create socket connection
        const newSocket = io('http://localhost:5001')
        socketRef.current = newSocket

        newSocket.on('connect', () => {
            setConnected(true)
            console.log('Connected to server')
        })

        newSocket.on('disconnect', () => {
            setConnected(false)
            console.log('Disconnected from server')
        })

        newSocket.on('message',(data)=>{
            setMessages(prev => [...prev, data])
        })

        // Cleanup function
        return () => {
            newSocket.close()
        }
    },[])

    const sendMessage = () => {
        if (socketRef.current && connected && message.trim()) {
            socketRef.current.emit('message', message)
            setMessage('')
        }
    }

  return (
    <div className="p-4">
      <div className="mb-2">
        Status: <span className={connected ? 'text-green-600' : 'text-red-600'}>
          {connected ? 'Connected' : 'Disconnected'}
        </span>
      </div>
      <div className="mb-4">
        {messages.map((msg, i) => (
          <div key={i} className="p-2 border-b">{msg}</div>
        ))}
      </div>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-2 mr-2"
        placeholder="Type message"
        onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
      />
      <button 
        onClick={sendMessage} 
        disabled={!connected}
        className="bg-blue-500 text-white px-4 py-2 disabled:bg-gray-400"
      >
        Send
      </button>
    </div>
  )
}

export default Message