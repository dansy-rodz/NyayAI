import { useState } from "react";
import { jsPDF } from "jspdf";
import { supabase } from "../supabase";

const DEFAULT_TPLS = [
  { id:"police", name:"Police Complaint",
    body: ({name,address,details}) =>
`To,
The Station House Officer
[Police Station]

Subject: Complaint

I, ${name}, residing at ${address}, wish to report: ${details}.

Sincerely,
${name}` },

  { id:"cyber", name:"Cyber Crime Report",
    body: ({name,address,details}) =>
`To,
The Cyber Crime Cell

Subject: Reporting Cyber Crime

I, ${name}, residing at ${address}, would like to report the following cyber crime: ${details}.

Request you to kindly take necessary action.

Sincerely,
${name}` },

  { id:"harassment", name:"Harassment Complaint",
    body: ({name,address,details}) =>
`To,
The Concerned Authority

Subject: Harassment Complaint

I, ${name}, residing at ${address}, wish to lodge a complaint regarding harassment: ${details}.

Please take strict action at the earliest.

Sincerely,
${name}` },

  { id:"property", name:"Property Dispute Complaint",
    body: ({name,address,details}) =>
`To,
The Concerned Officer

Subject: Property Dispute

I, ${name}, residing at ${address}, wish to file a complaint regarding a property dispute: ${details}.

Kindly take necessary legal steps.

Sincerely,
${name}` },
];

export default function Templates(){
  const [form, setForm] = useState({ name:"", address:"", details:"" });
  const [tpls, setTpls] = useState(DEFAULT_TPLS);
  const [tpl, setTpl] = useState("police");

  const [newTpl, setNewTpl] = useState({ name:"", body:"" });

  const selectedTpl = tpls.find(t=>t.id===tpl);

  const generate = ()=>{
    const doc = new jsPDF();
    doc.text(selectedTpl.body(form), 14, 20, { maxWidth: 180 });
    doc.save(`${selectedTpl.id}.pdf`);
  };

  const saveFIR = async () => {
  const { data, error } = await supabase
    .from("firs")
    .insert([{
      name: form.name,
      address: form.address,
      details: form.details,
      template: selectedTpl?.name || null,
    }]);

  if (error) {
    console.error("Supabase insert error:", error.message, error.details);
    alert("Failed to save FIR!");
  } else {
    console.log("Inserted data:", data);
    alert("FIR saved successfully in Supabase!");
  }
};

  const copyToClipboard = ()=>{
    navigator.clipboard.writeText(selectedTpl.body(form));
    alert("Template text copied to clipboard!");
  };

  const addTemplate = ()=>{
    if(!newTpl.name || !newTpl.body) return alert("Fill both fields!");
    const id = newTpl.name.toLowerCase().replace(/\s+/g,"_");
    setTpls([...tpls, { id, name:newTpl.name, body: ()=>newTpl.body }]);
    setNewTpl({ name:"", body:"" });
    setTpl(id);
    alert("New template added!");
  };

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-4">
      <h2 className="text-xl font-semibold">Document Templates</h2>

      {/* Input Fields */}
      <div className="grid sm:grid-cols-3 gap-2">
        <input className="border rounded-xl px-3 py-2" placeholder="Full Name"
          value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/>
        <input className="border rounded-xl px-3 py-2" placeholder="Address"
          value={form.address} onChange={(e)=>setForm({...form,address:e.target.value})}/>
        <input className="border rounded-xl px-3 py-2" placeholder="Details"
          value={form.details} onChange={(e)=>setForm({...form,details:e.target.value})}/>
      </div>

      {/* Template Selection */}
      <div className="flex gap-2 items-center flex-wrap">
        <select className="border rounded-xl px-3 py-2" value={tpl} onChange={e=>setTpl(e.target.value)}>
          {tpls.map(t=> <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <button onClick={generate} className="px-4 py-2 rounded-xl bg-black text-white">Download PDF</button>
        <button onClick={copyToClipboard} className="px-4 py-2 rounded-xl bg-gray-700 text-white">Copy Text</button>
      </div>

      {/* Preview Section */}
      <div className="bg-gray-50 p-4 rounded-xl border">
        <h3 className="font-semibold mb-2">Preview:</h3>
        <pre className="whitespace-pre-wrap">{selectedTpl.body(form)}</pre>
      </div>

      {/* Add New Template */}
      <div className="bg-white p-4 rounded-xl border">
        <h3 className="font-semibold mb-2">➕ Add New Template</h3>
        <input className="border rounded-xl px-3 py-2 w-full mb-2" placeholder="Template Name"
          value={newTpl.name} onChange={e=>setNewTpl({...newTpl, name:e.target.value})}/>
        <textarea className="border rounded-xl px-3 py-2 w-full mb-2" placeholder="Template Body (use plain text)"
          rows={5} value={newTpl.body} onChange={e=>setNewTpl({...newTpl, body:e.target.value})}/>
        <button onClick={addTemplate} className="px-4 py-2 rounded-xl bg-green-600 text-white">Add Template</button>
        <button onClick={saveFIR} className="px-4 py-2 rounded-xl bg-blue-600 text-white">
        Save to Database
        </button>
      </div>
    </main>
  );
}
