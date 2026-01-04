export default function FileUpload() {
  return (
    <div className="form-control w-full max-w-xs">
      <label className="label">
        <span className="label-text">Upload new document</span>
      </label>
      <input type="file" className="file-input file-input-bordered file-input-primary file-input-sm w-full" />
    </div>
  );
}