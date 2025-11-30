import React, { useState } from 'react';
import { Upload, FileText, Loader2, Send } from 'lucide-react';
import { analyzeBillOfLading, askDocumentQuestion, GEMINI_MODEL_NAME } from '../services/geminiOCR';

const OCRDemo = () => {
    const [apiKey, setApiKey] = useState('');
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [chatQuery, setChatQuery] = useState('');
    const [chatResponse, setChatResponse] = useState('');
    const [chatLoading, setChatLoading] = useState(false);

    React.useEffect(() => {
        const storedKey = sessionStorage.getItem('gemini_api_key');
        if (storedKey) {
            setApiKey(storedKey);
        }
    }, []);

    const handleApiKeyChange = (e) => {
        const newKey = e.target.value;
        setApiKey(newKey);
        sessionStorage.setItem('gemini_api_key', newKey);
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setResult(null);
            setError(null);
            setChatResponse('');

            // Create preview for images
            if (selectedFile.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPreview(reader.result);
                };
                reader.readAsDataURL(selectedFile);
            } else {
                setPreview(null);
            }
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;

        setLoading(true);
        setError(null);
        try {
            const data = await analyzeBillOfLading(file, apiKey);
            setResult(data);
        } catch (err) {
            setError(err.message || "Failed to analyze document");
        } finally {
            setLoading(false);
        }
    };

    const handleChatSubmit = async (e) => {
        e.preventDefault();
        if (!file || !chatQuery.trim()) return;

        setChatLoading(true);
        try {
            const response = await askDocumentQuestion(file, chatQuery, apiKey);
            setChatResponse(response);
        } catch (err) {
            setChatResponse("Error getting answer: " + err.message);
        } finally {
            setChatLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg my-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Bill of Lading OCR POC</h2>
            <p className="text-center text-gray-500 mb-6 text-sm">Powered by <span className="font-mono font-semibold text-blue-600">{GEMINI_MODEL_NAME}</span></p>

            {/* File Upload Section */}
            <div className="mb-8">
                <label
                    htmlFor="file-upload"
                    className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ${file ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-gray-400'
                        }`}
                >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {preview ? (
                            <div className="relative group">
                                <img src={preview} alt="Preview" className="max-h-52 object-contain rounded-lg shadow-sm" />
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                                    <p className="text-white font-medium">Click to change</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className={`p-4 rounded-full mb-3 ${file ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-500'}`}>
                                    <Upload className="w-8 h-8" />
                                </div>
                                {file ? (
                                    <div className="text-center">
                                        <p className="text-lg font-semibold text-blue-700 mb-1">File Selected!</p>
                                        <p className="text-sm text-blue-600 font-medium">{file.name}</p>
                                        <p className="text-xs text-blue-400 mt-2">Click to replace</p>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <p className="mb-2 text-lg text-gray-600"><span className="font-bold text-blue-600">Click to upload</span> or drag and drop</p>
                                        <p className="text-sm text-gray-500">PDF, PNG, JPG (MAX. 10MB)</p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                    <input id="file-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*,application/pdf" />
                </label>
            </div>

            {/* API Key Input */}
            <div className="mb-8">
                <label htmlFor="api-key" className="block text-sm font-medium text-gray-700 mb-2">
                    Gemini API Key (Required)
                </label>
                <input
                    type="password"
                    id="api-key"
                    value={apiKey}
                    onChange={handleApiKeyChange}
                    placeholder="Enter your Gemini API Key"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Your key is saved in this browser session only.
                </p>
            </div>

            {/* Analyze Button */}
            <div className="flex flex-col items-center justify-center mb-10">
                <button
                    onClick={handleAnalyze}
                    disabled={!file || loading || !apiKey}
                    className={`group relative flex items-center justify-center px-8 py-4 text-xl font-bold text-white rounded-full shadow-lg transition-all transform hover:scale-105 active:scale-95 ${!file
                        ? 'bg-gray-300 cursor-not-allowed opacity-70'
                        : loading
                            ? 'bg-blue-400 cursor-wait'
                            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl ring-4 ring-blue-50 ring-offset-2'
                        }`}
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                            Processing Document...
                        </>
                    ) : (
                        <>
                            <FileText className={`w-6 h-6 mr-3 ${file ? 'animate-pulse' : ''}`} />
                            {file ? "Analyze Document Now" : "Upload a File to Analyze"}
                        </>
                    )}
                </button>
                {file && !loading && !result && (
                    <p className="mt-3 text-sm text-blue-600 font-medium animate-bounce">
                        Ready to go! Click the button above.
                    </p>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="p-4 mb-6 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
                    <span className="font-medium">Error:</span> {error}
                </div>
            )}

            {/* Results Section */}
            {/* Results Section */}
            {result && (
                <div className="mt-8">
                    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                        <h3 className="text-xl font-semibold mb-4 text-gray-800">Extracted Data (JSON)</h3>
                        <pre className="bg-gray-900 text-green-400 p-4 rounded-md overflow-x-auto text-sm font-mono">
                            {JSON.stringify(result, null, 2)}
                        </pre>
                    </div>

                    {/* Chat Interface */}
                    <div className="mt-8 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                        <h3 className="text-xl font-semibold mb-4 text-gray-800">Ask about this document</h3>
                        <form onSubmit={handleChatSubmit} className="flex gap-2 mb-4">
                            <input
                                type="text"
                                value={chatQuery}
                                onChange={(e) => setChatQuery(e.target.value)}
                                placeholder="e.g., Is there any hazardous material?"
                                className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            <button
                                type="submit"
                                disabled={chatLoading || !chatQuery.trim()}
                                className="bg-gray-800 text-white p-2 rounded-md hover:bg-gray-700 disabled:opacity-50"
                            >
                                {chatLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                            </button>
                        </form>
                        {chatResponse && (
                            <div className="bg-gray-100 p-3 rounded-md text-sm text-gray-800">
                                <strong>Answer:</strong> {chatResponse}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default OCRDemo;
