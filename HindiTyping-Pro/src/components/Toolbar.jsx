function Toolbar({
  onCopy,
  onClear,
  onDownload,
}) {
  return (
    <div className="toolbar">

      <button onClick={onCopy}>📋 Copy</button>

      <button onClick={onClear}>🗑 Clear</button>

      <button onClick={onDownload}>⬇ Download</button>

      <button disabled>🎤 Voice</button>

      <button disabled>🌙 Dark</button>

    </div>
  );
}

export default Toolbar;