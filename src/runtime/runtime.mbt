///|
#borrow(cmd)
extern "C" fn exec_ffi(cmd : Bytes) -> Bytes = "mizchi_wacon_runtime_exec"

///|
#borrow(cmd)
extern "C" fn system_ffi(cmd : Bytes) -> Int32 = "mizchi_wacon_runtime_system"

///|
fn str_to_c(s : String) -> Bytes {
  let encoded = @utf8.encode(s)
  encoded.add(Bytes::make(1, b'\x00'))
}

///|
fn bytes_to_str(b : Bytes) -> String {
  @utf8.decode_lossy(b[:])
}

///|
/// Runtime configuration
#derive(Debug, Eq)
pub(all) struct RuntimeConfig {
  /// Path to wasmtime binary
  wasmtime_path : String
  /// Local store directory for OCI blobs
  store_dir : String
}

///|
pub fn RuntimeConfig::default() -> RuntimeConfig {
  { wasmtime_path: "wasmtime", store_dir: ".wacon/store", }
}

///|
/// Build the local blob path from a digest
pub fn blob_path(config : RuntimeConfig, digest : String) -> String {
  let parts = digest.split(":").collect()
  if parts.length() == 2 {
    config.store_dir + "/" + parts[0].to_owned() + "/" + parts[1].to_owned()
  } else {
    config.store_dir + "/" + digest
  }
}

///|
/// Build the wasmtime command string
pub fn build_run_command(config : RuntimeConfig, wasm_path : String) -> String {
  config.wasmtime_path + " run " + wasm_path
}

///|
/// Execute a command and return stdout
pub fn exec_command(cmd : String) -> String {
  let result = exec_ffi(str_to_c(cmd))
  bytes_to_str(result)
}

///|
/// Execute a command and return exit code
pub fn system_command(cmd : String) -> Int32 {
  system_ffi(str_to_c(cmd))
}

///|
/// Run a WASM module with wasmtime
pub fn run_wasm(config : RuntimeConfig, wasm_path : String) -> String {
  let cmd = build_run_command(config, wasm_path)
  exec_command(cmd)
}

///|
pub impl Show for RuntimeConfig with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}
