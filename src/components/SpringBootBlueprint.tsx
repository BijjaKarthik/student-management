import React, { useState } from 'react';
import { ARCHITECTURAL_BLUEPRINTS } from '../mockData';
import { Database, FileCode, Terminal, HelpCircle, Send, CheckCircle2, Copy, Play } from 'lucide-react';

export default function SpringBootBlueprint() {
  const [activeTab, setActiveTab] = useState<'entity' | 'repo' | 'controller' | 'pom' | 'mysql' | 'postman'>('entity');
  const [copied, setCopied] = useState(false);
  
  // Postman Simulator State
  const [selectedEndpoint, setSelectedEndpoint] = useState<'get_all' | 'get_one' | 'create' | 'update' | 'delete'>('get_all');
  const [simulatedResponse, setSimulatedResponse] = useState<string>('');
  const [simulating, setSimulating] = useState(false);

  // Endpoint Details for Postman simulator
  const ENDPOINT_SPECS = {
    get_all: {
      method: 'GET',
      url: 'http://localhost:8080/api/students',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: null,
      response: `[
  {
    "id": "std-001",
    "name": "Sarah Connor",
    "email": "sarah.connor@university.edu",
    "phone": "+1 (555) 019-2834",
    "major": "Computer Science",
    "rollNumber": "CS-2023-0042",
    "enrollmentDate": "2023-09-05",
    "status": "Active",
    "gpa": 3.85
  },
  {
    "id": "std-003",
    "name": "John Connor",
    "email": "jconnor@university.edu",
    "phone": "+1 (555) 012-4455",
    "major": "Computer Science",
    "rollNumber": "CS-2024-0011",
    "enrollmentDate": "2024-09-04",
    "status": "Active",
    "gpa": 3.91
  }
]`
    },
    get_one: {
      method: 'GET',
      url: 'http://localhost:8080/api/students/std-001',
      headers: {
        'Accept': 'application/json'
      },
      body: null,
      response: `{
  "id": "std-001",
  "name": "Sarah Connor",
  "email": "sarah.connor@university.edu",
  "phone": "+1 (555) 019-2834",
  "major": "Computer Science",
  "rollNumber": "CS-2023-0042",
  "enrollmentDate": "2023-09-05",
  "status": "Active",
  "gpa": 3.85
}`
    },
    create: {
      method: 'POST',
      url: 'http://localhost:8080/api/students',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: `{
  "name": "Edward Furlong",
  "email": "efurlong@university.edu",
  "phone": "+1 (555) 018-9900",
  "major": "Computer Science",
  "rollNumber": "CS-2025-4421",
  "enrollmentDate": "2025-09-05",
  "status": "Active"
}`,
      response: `{
  "id": "std-8f2a1b9c",
  "name": "Edward Furlong",
  "email": "efurlong@university.edu",
  "phone": "+1 (555) 018-9900",
  "major": "Computer Science",
  "rollNumber": "CS-2025-4421",
  "enrollmentDate": "2025-09-05",
  "status": "Active",
  "gpa": 0.00
}`
    },
    update: {
      method: 'PUT',
      url: 'http://localhost:8080/api/students/std-001',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: `{
  "name": "Sarah Connor Dyson",
  "email": "sarah.connor@university.edu",
  "phone": "+1 (555) 019-2834",
  "major": "Cybernetics & AI",
  "status": "Active"
}`,
      response: `{
  "id": "std-001",
  "name": "Sarah Connor Dyson",
  "email": "sarah.connor@university.edu",
  "phone": "+1 (555) 019-2834",
  "major": "Cybernetics & AI",
  "rollNumber": "CS-2023-0042",
  "enrollmentDate": "2023-09-05",
  "status": "Active",
  "gpa": 3.85
}`
    },
    delete: {
      method: 'DELETE',
      url: 'http://localhost:8080/api/students/std-001',
      headers: {},
      body: null,
      response: `/* HTTP/1.1 204 No Content */`
    }
  };

  const handleCopy = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runPostmanSimulation = () => {
    setSimulatedResponse('');
    setSimulating(true);
    setTimeout(() => {
      setSimulatedResponse(ENDPOINT_SPECS[selectedEndpoint].response);
      setSimulating(false);
    }, 600);
  };

  const getCodeContent = () => {
    switch (activeTab) {
      case 'entity':
        return ARCHITECTURAL_BLUEPRINTS.spring_entity;
      case 'repo':
        return ARCHITECTURAL_BLUEPRINTS.spring_repo;
      case 'controller':
        return ARCHITECTURAL_BLUEPRINTS.spring_controller;
      case 'pom':
        return ARCHITECTURAL_BLUEPRINTS.maven_pom;
      case 'mysql':
        return ARCHITECTURAL_BLUEPRINTS.mysql_ddl;
      default:
        return '';
    }
  };

  const getFileName = () => {
    switch (activeTab) {
      case 'entity': return 'Student.java (JPA Entity Model)';
      case 'repo': return 'StudentRepository.java (Spring Data JPA)';
      case 'controller': return 'StudentController.java (REST endpoints)';
      case 'pom': return 'pom.xml (Maven Dependency descriptors)';
      case 'mysql': return 'schema_mysql.sql (Database DDL)';
      default: return '';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-slate-800" id="blueprint-root">
      {/* Sidebar navigation tabs (3/12 width) */}
      <div className="lg:col-span-3 space-y-4" id="blueprint-tabs-nav">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-500" />
            Backend Architecture
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Examine production-ready Spring Boot components, JPA persistence entities, and database structural layers matching your requested stack.
          </p>

          <div className="space-y-1.5 pt-2" id="blueprint-tabs-list">
            <button
              onClick={() => setActiveTab('entity')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${activeTab === 'entity' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-700'}`}
            >
              <FileCode className="w-4 h-4 text-emerald-400" />
              <span>Student.java (JPA)</span>
            </button>

            <button
              onClick={() => setActiveTab('repo')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${activeTab === 'repo' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-700'}`}
            >
              <FileCode className="w-4 h-4 text-emerald-400" />
              <span>StudentRepository.java</span>
            </button>

            <button
              onClick={() => setActiveTab('controller')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${activeTab === 'controller' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-700'}`}
            >
              <FileCode className="w-4 h-4 text-emerald-400" />
              <span>StudentController.java</span>
            </button>

            <button
              onClick={() => setActiveTab('pom')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${activeTab === 'pom' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-700'}`}
            >
              <FileCode className="w-4 h-4 text-amber-500" />
              <span>pom.xml (Maven POM)</span>
            </button>

            <button
              onClick={() => setActiveTab('mysql')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${activeTab === 'mysql' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-50 hover:bg-slate-100 text-slate-700'}`}
            >
              <Database className="w-4 h-4 text-blue-500" />
              <span>schema_mysql.sql (DDL)</span>
            </button>

            <div className="h-[1px] bg-slate-100 my-2" />

            <button
              onClick={() => setActiveTab('postman')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${activeTab === 'postman' ? 'bg-slate-900 text-white shadow-xs' : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'}`}
            >
              <Terminal className="w-4 h-4 text-indigo-500" />
              <span>Postman / API Simulator</span>
            </button>
          </div>
        </div>

        {/* Informative tips box */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
          <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-slate-400" />
            SpringBoot + MySQL Bridge
          </h4>
          <p className="text-slate-500 leading-relaxed text-[11px]">
            In a real-world scenario, your React.js client coordinates with Spring Boot REST Controllers over CORS. Hibernate Maps MySQL columns cleanly to entity beans.
          </p>
        </div>
      </div>

      {/* Main content viewport (9/12 width) */}
      <div className="lg:col-span-9" id="blueprint-viewport">
        {activeTab !== 'postman' ? (
          /* CODE TABS VIEWER */
          <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-lg overflow-hidden flex flex-col h-[600px]" id="code-viewer-panel">
            {/* Header bar of code editor */}
            <div className="bg-slate-950 px-5 py-3.5 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="flex gap-1.5 shrink-0">
                  <span className="w-3 h-3 bg-rose-500 rounded-full" />
                  <span className="w-3 h-3 bg-amber-500 rounded-full" />
                  <span className="w-3 h-3 bg-emerald-500 rounded-full" />
                </span>
                <span className="text-xs font-mono font-medium text-slate-400 ml-2">
                  {getFileName()}
                </span>
              </div>
              
              <button
                onClick={() => handleCopy(getCodeContent())}
                className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors cursor-pointer"
              >
                {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Code'}</span>
              </button>
            </div>

            {/* Editor Body */}
            <pre className="p-5 font-mono text-xs text-slate-300 overflow-y-auto leading-relaxed whitespace-pre-wrap select-all flex-1" id="code-display-block">
              <code>{getCodeContent()}</code>
            </pre>
          </div>
        ) : (
          /* INTERACTIVE POSTMAN / API CLIENT SIMULATOR */
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[600px]" id="postman-simulator">
            {/* Postman Header */}
            <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-indigo-600" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Postman Client Workspace</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Test mock HTTP request mappings from React.js to Spring Boot Controllers</p>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded text-[10px] font-bold tracking-wider font-mono">
                MOCK API CLIENT
              </span>
            </div>

            {/* Workspace Body */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-200 overflow-hidden">
              
              {/* Left Column: API Requests Directory (2/5 columns) */}
              <div className="md:col-span-2 p-4 space-y-3 bg-slate-50/50 overflow-y-auto">
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">REST Endpoints Directory</h5>
                
                <div className="space-y-1.5" id="postman-requests-list">
                  {/* GET ALL */}
                  <button
                    onClick={() => { setSelectedEndpoint('get_all'); setSimulatedResponse(''); }}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${selectedEndpoint === 'get_all' ? 'bg-white border-indigo-200 ring-2 ring-indigo-500/10' : 'bg-transparent border-transparent hover:bg-slate-100'}`}
                  >
                    <span className="px-1.5 py-0.5 bg-sky-50 text-sky-700 font-mono text-[9px] font-bold border border-sky-200 rounded shrink-0">GET</span>
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold text-slate-800 block">Get All Students</span>
                      <span className="text-[9px] font-mono text-slate-400">/api/students</span>
                    </div>
                  </button>

                  {/* GET ONE */}
                  <button
                    onClick={() => { setSelectedEndpoint('get_one'); setSimulatedResponse(''); }}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${selectedEndpoint === 'get_one' ? 'bg-white border-indigo-200 ring-2 ring-indigo-500/10' : 'bg-transparent border-transparent hover:bg-slate-100'}`}
                  >
                    <span className="px-1.5 py-0.5 bg-sky-50 text-sky-700 font-mono text-[9px] font-bold border border-sky-200 rounded shrink-0">GET</span>
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold text-slate-800 block">Get Student File</span>
                      <span className="text-[9px] font-mono text-slate-400">/api/students/&#123;id&#125;</span>
                    </div>
                  </button>

                  {/* POST */}
                  <button
                    onClick={() => { setSelectedEndpoint('create'); setSimulatedResponse(''); }}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${selectedEndpoint === 'create' ? 'bg-white border-indigo-200 ring-2 ring-indigo-500/10' : 'bg-transparent border-transparent hover:bg-slate-100'}`}
                  >
                    <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-700 font-mono text-[9px] font-bold border border-emerald-200 rounded shrink-0">POST</span>
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold text-slate-800 block">Create Student Record</span>
                      <span className="text-[9px] font-mono text-slate-400">/api/students</span>
                    </div>
                  </button>

                  {/* PUT */}
                  <button
                    onClick={() => { setSelectedEndpoint('update'); setSimulatedResponse(''); }}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${selectedEndpoint === 'update' ? 'bg-white border-indigo-200 ring-2 ring-indigo-500/10' : 'bg-transparent border-transparent hover:bg-slate-100'}`}
                  >
                    <span className="px-1.5 py-0.5 bg-amber-50 text-amber-700 font-mono text-[9px] font-bold border border-amber-200 rounded shrink-0">PUT</span>
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold text-slate-800 block">Update Student File</span>
                      <span className="text-[9px] font-mono text-slate-400">/api/students/&#123;id&#125;</span>
                    </div>
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => { setSelectedEndpoint('delete'); setSimulatedResponse(''); }}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${selectedEndpoint === 'delete' ? 'bg-white border-indigo-200 ring-2 ring-indigo-500/10' : 'bg-transparent border-transparent hover:bg-slate-100'}`}
                  >
                    <span className="px-1.5 py-0.5 bg-rose-50 text-rose-700 font-mono text-[9px] font-bold border border-rose-200 rounded shrink-0">DEL</span>
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold text-slate-800 block">Delete Student File</span>
                      <span className="text-[9px] font-mono text-slate-400">/api/students/&#123;id&#125;</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Right Column: Execution Workspace & Console Output (3/5 columns) */}
              <div className="md:col-span-3 p-5 flex flex-col h-full overflow-hidden">
                {/* Endpoint execution URL bar */}
                <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-xl border border-slate-200 shrink-0">
                  <span className={`px-2.5 py-1 text-[10px] font-extrabold font-mono rounded-lg ${ENDPOINT_SPECS[selectedEndpoint].method === 'GET' ? 'bg-sky-500 text-white' : ENDPOINT_SPECS[selectedEndpoint].method === 'POST' ? 'bg-emerald-500 text-white' : ENDPOINT_SPECS[selectedEndpoint].method === 'PUT' ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'}`}>
                    {ENDPOINT_SPECS[selectedEndpoint].method}
                  </span>
                  <input
                    type="text"
                    readOnly
                    value={ENDPOINT_SPECS[selectedEndpoint].url}
                    className="flex-1 bg-transparent font-mono text-[10px] text-slate-700 focus:outline-none px-2 select-all"
                  />
                  <button
                    onClick={runPostmanSimulation}
                    disabled={simulating}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 transition-colors text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{simulating ? 'Sending...' : 'Send'}</span>
                  </button>
                </div>

                {/* HTTP Headers and request body if applicable */}
                <div className="mt-4 flex-1 flex flex-col gap-4 overflow-hidden">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Headers</span>
                    <div className="bg-slate-50 border border-slate-200/50 p-2.5 rounded-lg text-[10px] font-mono text-slate-600">
                      <div>Accept: application/json</div>
                      {ENDPOINT_SPECS[selectedEndpoint].headers['Content-Type'] && (
                        <div>Content-Type: application/json</div>
                      )}
                    </div>
                  </div>

                  {ENDPOINT_SPECS[selectedEndpoint].body && (
                    <div className="space-y-1 overflow-hidden flex flex-col h-1/3 shrink-0">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Request Body (JSON)</span>
                      <pre className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-mono text-slate-700 overflow-y-auto whitespace-pre leading-normal select-all">
                        {ENDPOINT_SPECS[selectedEndpoint].body}
                      </pre>
                    </div>
                  )}

                  {/* Execution Response Console Output */}
                  <div className="space-y-1 flex-1 flex flex-col overflow-hidden">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Console Response Body</span>
                    <div className="bg-slate-900 border border-slate-850 rounded-xl p-3.5 font-mono text-[10px] text-slate-300 overflow-y-auto whitespace-pre leading-relaxed select-all flex-1" id="postman-response-window">
                      {simulating ? (
                        <div className="flex items-center justify-center h-full text-slate-500 animate-pulse">
                          <span>Connecting to com.university.sms.StudentController REST Controller ...</span>
                        </div>
                      ) : simulatedResponse ? (
                        <code>{simulatedResponse}</code>
                      ) : (
                        <div className="flex items-center justify-center h-full text-slate-500 text-center flex-col gap-1 text-[11px]">
                          <span>No transaction sent yet.</span>
                          <span>Click the <strong className="text-indigo-400">"Send"</strong> button to simulate client execution.</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
