import { useState } from "react";
import API from "../api/api";

const UploadInvoice = ({ onExtract }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("image/")) {
      alert("Please upload a valid invoice image");
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("Invoice image must be less than 5 MB");
      event.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please choose an invoice image first");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("invoice", file);

      const response = await API.post("/expenses/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      onExtract(response.data);
      alert("AI extracted invoice details. Please review before saving.");
    } catch (error) {
      alert(error.response?.data?.error || error.response?.data?.message || "AI extraction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Upload Invoice</h2>
        <p className="text-sm text-slate-500">AI extracts details first. You decide when to save.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
        <button
          onClick={handleUpload}
          disabled={loading}
          className="rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? "Extracting..." : "Extract Bill"}
        </button>
      </div>
    </section>
  );
};

export default UploadInvoice;
