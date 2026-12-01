///|
/// WASM value types
#derive(Debug, Eq)
pub(all) enum ValType {
  I32
  I64
  F32
  F64
}

///|
/// Function type (params -> results)
#derive(Debug, Eq)
pub(all) struct FuncType {
  params : Array[ValType]
  results : Array[ValType]
}

///|
/// Import entry
#derive(Debug, Eq)
pub(all) struct Import {
  module_name : String
  field_name : String
  desc : ImportDesc
}

///|
/// Import description
#derive(Debug, Eq)
pub(all) enum ImportDesc {
  Func(Int32) // type index
  Memory(Int32, Int32?) // min, max?
}

///|
/// Export entry
#derive(Debug, Eq)
pub(all) struct Export {
  name : String
  kind : ExportKind
  index : Int32
}

///|
#derive(Debug, Eq)
pub(all) enum ExportKind {
  Func
  Table
  Memory
  Global
}

///|
/// Memory type
#derive(Debug, Eq)
pub(all) struct MemType {
  min : Int32
  max : Int32?
}

///|
/// Data segment
#derive(Debug, Eq)
pub(all) struct DataSegment {
  memory_index : Int32
  offset_expr : Array[Instr]
  data : Bytes
}

///|
/// WASM instruction
#derive(Debug, Eq)
pub(all) enum Instr {
  // Control
  Unreachable
  Nop
  End
  Return
  Call(Int32)
  Drop
  // Constants
  I32Const(Int32)
  I64Const(Int64)
  // Memory
  I32Load(Int32, Int32) // align, offset
  I32Store(Int32, Int32) // align, offset
  // Arithmetic i32
  I32Add
  I32Sub
  I32Mul
  I32And
  I32Or
  I32Eqz
  I32Eq
  I32LtS
  I32GeS
  // Local/Global
  LocalGet(Int32)
  LocalSet(Int32)
  LocalTee(Int32)
  GlobalGet(Int32)
  GlobalSet(Int32)
}

///|
/// Code body for a function
#derive(Debug, Eq)
pub(all) struct FuncBody {
  locals : Array[ValType]
  code : Array[Instr]
}

///|
/// Parsed WASM module
#derive(Debug, Eq)
pub(all) struct Module {
  types : Array[FuncType]
  imports : Array[Import]
  functions : Array[Int32] // type indices for defined functions
  memories : Array[MemType]
  exports : Array[Export]
  codes : Array[FuncBody]
  datas : Array[DataSegment]
}

///|
pub impl Show for ValType with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for FuncType with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for Import with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for ImportDesc with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for Export with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for ExportKind with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for MemType with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for DataSegment with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for Instr with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for FuncBody with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for Module with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}
