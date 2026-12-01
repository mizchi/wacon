///|
/// Inode types
#derive(Debug, Eq)
pub(all) enum InodeType {
  File
  Dir
  Symlink
}

///|
/// In-memory inode
#derive(Debug)
pub(all) struct Inode {
  itype : InodeType
  /// File content (for File type)
  data : Bytes
  /// Symlink target (for Symlink type)
  link_target : String
  /// Directory entries: name -> inode index
  children : Map[String, Int32]
  /// File mode (permissions)
  mode : Int32
}

///|
/// Open file descriptor
#derive(Debug)
pub(all) struct OpenFile {
  inode_idx : Int32
  mut offset : Int32
  flags : Int32
  /// For directory: whether getdents already returned entries
  mut dir_read : Bool
}

///|
/// Virtual filesystem
#derive(Debug)
pub(all) struct Vfs {
  inodes : Array[Inode]
  /// File descriptor table (fd -> OpenFile)
  fds : Map[Int32, OpenFile]
  /// Next fd number
  mut next_fd : Int32
  /// Current working directory inode
  mut cwd : Int32
}

///|
// Open flags
pub let o_rdonly : Int32 = 0

///|
pub let o_wronly : Int32 = 1

///|
pub let o_rdwr : Int32 = 2

///|
pub let o_creat : Int32 = 64

///|
pub let o_directory : Int32 = 0x10000

///|
pub let at_fdcwd : Int32 = -100

///|
pub impl Show for InodeType with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for Inode with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for OpenFile with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for Vfs with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}
