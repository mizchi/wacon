/* Build with clang --target=riscv64-linux-gnu -march=rv64i -mabi=lp64
   -nostdlib -static -fuse-ld=lld fixtures/hello-rv64i.S -o fixtures/hello-rv64i.elf */
.section .text
.globl _start
_start:
    li a0, 1
    la a1, message
    li a2, 17
    li a7, 64
    ecall
    li a0, 0
    li a7, 93
    ecall

.section .rodata
message:
    .ascii "hello from rv64!\n"
