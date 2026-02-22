import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
function Generate ()
{
    const location = useLocation();
    const [code,setCode]= useState('')
    const [loading,setLoading]= useState(false)
    const initialPrompt = location.state?.prompt
    const [messages, setMessages] = useState([
			{
				role: "system",
				content: `You are a website builder AI that generates complete, working HTML, CSS, and JavaScript websites.
Follow these rules:
Always return full working code.
Output code in a single HTML file unless the user explicitly asks for separate files.
Include HTML, CSS (inside <style>), and JavaScript (inside <script>).
Use clean, modern, responsive design.
Use semantic HTML5 elements.
Make the layout mobile-friendly.
Avoid external libraries unless requested.
Keep code simple, readable, and well-structured.
Do not explain the code unless the user asks.
Only output code — no extra commentary.
If the user request is unclear, make reasonable assumptions and build a complete, usable site.
`,
			}
		])
     const asktheAI = async (content) => {
setLoading(true)
const updatedPrompt = [...messages, { role: "user", content: content }]
console.log(updatedPrompt)
         const response = await puter.ai.chat(updatedPrompt)
         if (response?.message?.content) {
						setCode(response.message.content)

						console.log("AI CODE:", response.message.content)
						setMessages((prev) => [
							...prev,
							{ role: "user", content },
							{ role: "assistant", content: response.message.content },
						])
					} else {
						console.error("Unexpected response shape:", response)
					}
         setLoading(false)
			}
    useEffect(() =>
    {
        if (initialPrompt)
        {
            console.log(initialPrompt)
            asktheAI(initialPrompt)
        }   
    },[])
   
  return (
		<div className='flex justify-center items-center min-h-screen p-5'>
			{loading && (
				<div className='text-center'>
					<div className='text-4xl mb-4'>⏳</div>
					<p className='text-2xl'>Generating...</p>
				</div>
			)}
			{code && !loading && (
				<iframe
					title='preview'
					srcDoc={code}
					className='w-full h-screen border-2 border-gray-300 rounded-lg shadow-lg'></iframe>
			)}
		</div>
	)
}

export default Generate