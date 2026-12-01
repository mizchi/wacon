(module
  (type (;0;) (func (param i32 i32 i32 i32) (result i32)))
  (type (;1;) (func))
  (import "wasi_snapshot_preview1" "fd_write" (func $fd_write (;0;) (type 0)))
  (memory (;0;) 1)
  (export "memory" (memory 0))
  (export "_start" (func 1))
  (func (;1;) (type 1)
    i32.const 0
    i32.const 8
    i32.store
    i32.const 4
    i32.const 17
    i32.store
    i32.const 1
    i32.const 0
    i32.const 1
    i32.const 100
    call $fd_write
    drop
  )
  (data (;0;) (i32.const 8) "hello from wacon\0a")
)
