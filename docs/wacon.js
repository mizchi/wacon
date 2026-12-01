var $bytes_literal$0 = new Uint8Array();
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGUsiEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGiRP36mizchi5wacon3vfs8OpenFileE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGiRP36mizchi5wacon3vfs8OpenFileE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsiEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var _M0FPC28encoding4utf816encode__utf8__js = (() => {
   const encoder = new TextEncoder();
   return function(src, start, len, bom) {
     const end = start + len;
     const encoded = encoder.encode(src.slice(start, end));
     if (!bom) {
       return encoded;
     }
     const result = new Uint8Array(encoded.length + 3);
     result[0] = 0xEF;
     result[1] = 0xBB;
     result[2] = 0xBF;
     result.set(encoded, 3);
     return result;
   };
 })();
var _M0FPC28encoding4utf823decode__utf8__lossy__js = ((preserveBOMDecoder, dropBOMDecoder) => function(bytes, start, len, preserveBOM) {
   const end = start + len;
   const slice = bytes.subarray(start, end);
   const decoder = preserveBOM ? preserveBOMDecoder : dropBOMDecoder;
   return decoder.decode(slice);
 })(
   new TextDecoder("utf-8", { ignoreBOM: true }),
   new TextDecoder("utf-8", { ignoreBOM: false }),
 );
function _M0TP36mizchi5wacon3vfs5Inode(param0, param1, param2, param3, param4) {
  this.itype = param0;
  this.data = param1;
  this.link_target = param2;
  this.children = param3;
  this.mode = param4;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP36mizchi5wacon3vfs3Vfs(param0, param1, param2, param3) {
  this.inodes = param0;
  this.fds = param1;
  this.next_fd = param2;
  this.cwd = param3;
}
function _M0TPB5ArrayGRP36mizchi5wacon3vfs5InodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUiRP36mizchi5wacon3vfs8OpenFileEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGcE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP36mizchi5wacon3vfs8OpenFile(param0, param1, param2, param3) {
  this.inode_idx = param0;
  this.offset = param1;
  this.flags = param2;
  this.dir_read = param3;
}
function _M0TPB5ArrayGyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGyE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUsRP36mizchi5wacon3vfs9InodeTypeEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP36mizchi5wacon4rv643Fpu(param0, param1, param2) {
  this.regs = param0;
  this.fflags = param1;
  this.frm = param2;
}
function _M0TP36mizchi5wacon4rv643Cpu(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this.regs = param0;
  this.pc = param1;
  this.memory = param2;
  this.fpu = param3;
  this.vfs = param4;
  this.stdout = param5;
  this.halted = param6;
  this.exit_code = param7;
  this.trace_syscalls = param8;
  this.syscall_trace = param9;
  this.last_syscall = param10;
  this.repeat_count = param11;
}
function _M0TPB5ArrayGlE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC15bytes9BytesView(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function $f64_reinterpret_i64(a) {
  $reinterpret_view.setFloat64(0, a, false);
  return BigInt.asUintN(64, $reinterpret_view.getBigUint64(0, false));
}
function $i32_reinterpret_f32(a) {
  $reinterpret_view.setFloat32(0, a, true);
  return $reinterpret_view.getInt32(0, true);
}
function $f32_reinterpret_i32(a) {
  $reinterpret_view.setInt32(0, a, true);
  return $reinterpret_view.getFloat32(0, true);
}
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0TPB5ArrayGRP36mizchi5wacon4rv6410ElfSegmentE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP36mizchi5wacon4rv6410ElfSegment(param0, param1, param2, param3) {
  this.vaddr = param0;
  this.file_offset = param1;
  this.file_size = param2;
  this.mem_size = param3;
}
function _M0TP36mizchi5wacon4rv647ElfInfo(param0, param1, param2, param3, param4, param5) {
  this.entry = param0;
  this.elf_type = param1;
  this.segments = param2;
  this.rela_offset = param3;
  this.rela_size = param4;
  this.rela_ent = param5;
}
var _M0FP46mizchi5wacon3cmd4wasm17js__write__stdout = (s) => { if (window.__wacon_write) window.__wacon_write(s); else console.log(s); };
var _M0FP46mizchi5wacon3cmd4wasm18js__get__elf__data = () => { return window.__wacon_elf_data || new Uint8Array(0); };
var _M0FP46mizchi5wacon3cmd4wasm13js__get__argv = () => { return window.__wacon_argv || "echo hello"; };
var _M0FP46mizchi5wacon3cmd4wasm18js__install__block = (pc, code) => { if (!window.__jit_blocks) window.__jit_blocks = {}; try { window.__jit_blocks[pc] = new Function('r','dv', code); } catch(e) { /* skip invalid */ } };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS249GUsiEE = 0;
var _M0MPB4Iter4nextN6constrS250GUsiEE = 0;
var _M0MPB4Iter4IterN6constrS261GUsiEE = 0;
var _M0FP36mizchi5wacon4rv649pie__base = 4194304n;
var _M0FP36mizchi5wacon4rv6410expand__q2N6constrS1118 = 1048691n;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP36mizchi5wacon4rv6413compile__instN5tupleS1178 = { _0: "return -2n;", _1: true };
var _M0FP36mizchi5wacon4rv6413compile__instN5tupleS1179 = { _0: "return -1n;", _1: true };
var _M0FP36mizchi5wacon4rv649exec__fopN10sign__maskS1235 = 9223372036854775808n;
var _M0FP36mizchi5wacon4rv649exec__fopN9val__maskS1236 = 9223372036854775807n;
var _M0MP36mizchi5wacon3vfs3Vfs4readN5tupleS749 = { _0: $bytes_literal$0, _1: -9 };
var _M0MP36mizchi5wacon3vfs3Vfs4readN5tupleS750 = { _0: $bytes_literal$0, _1: -21 };
var _M0MP36mizchi5wacon3vfs3Vfs4readN5tupleS751 = { _0: $bytes_literal$0, _1: 0 };
var _M0MP36mizchi5wacon3vfs3Vfs4statN5tupleS779 = { _0: -2, _1: 0, _2: 0 };
var _M0MP36mizchi5wacon3vfs3Vfs5fstatN5tupleS768 = { _0: -9, _1: 0, _2: 0 };
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGlE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGlE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGlE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGlE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGlE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0IP016_24default__implPB2Eq10not__equalGRP36mizchi5wacon3vfs9InodeTypeE(x, y) {
  return !_M0IP36mizchi5wacon3vfs9InodeTypePB2Eq5equal(x, y);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsiEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS250GUsiEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS249GUsiEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsiEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS261GUsiEE;
  }
  return new _M0TPB4IterGUsiEE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String11from__array(chars) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(chars.end - chars.start | 0, 4) | 0);
  const _bind = chars.end - chars.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = chars.buf[chars.start + _ | 0];
      _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGyE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGlE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGyE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = new Uint8Array([]);
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGlE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGlE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGyE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGyE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGyE(self, new_cap);
}
function _M0MPC15array5Array7reallocGlE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGlE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGlE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array4pushGyE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGyE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGlE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGlE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGiRP36mizchi5wacon3vfs8OpenFileE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiRP36mizchi5wacon3vfs8OpenFileE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGiRP36mizchi5wacon3vfs8OpenFileE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGiRP36mizchi5wacon3vfs8OpenFileE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGiRP36mizchi5wacon3vfs8OpenFileE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiRP36mizchi5wacon3vfs8OpenFileE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiRP36mizchi5wacon3vfs8OpenFileE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiRP36mizchi5wacon3vfs8OpenFileE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiRP36mizchi5wacon3vfs8OpenFileE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiRP36mizchi5wacon3vfs8OpenFileE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiRP36mizchi5wacon3vfs8OpenFileE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGiRP36mizchi5wacon3vfs8OpenFileE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiRP36mizchi5wacon3vfs8OpenFileE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiRP36mizchi5wacon3vfs8OpenFileE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiRP36mizchi5wacon3vfs8OpenFileE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiRP36mizchi5wacon3vfs8OpenFileE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiRP36mizchi5wacon3vfs8OpenFileE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiRP36mizchi5wacon3vfs8OpenFileE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiRP36mizchi5wacon3vfs8OpenFileE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiRP36mizchi5wacon3vfs8OpenFileE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiRP36mizchi5wacon3vfs8OpenFileE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGiRP36mizchi5wacon3vfs8OpenFileE(self, key, value) {
  _M0MPB3Map15set__with__hashGiRP36mizchi5wacon3vfs8OpenFileE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGiRP36mizchi5wacon3vfs8OpenFileE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiRP36mizchi5wacon3vfs8OpenFileE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiRP36mizchi5wacon3vfs8OpenFileE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGiRP36mizchi5wacon3vfs8OpenFileE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGiRP36mizchi5wacon3vfs8OpenFileE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13remove__entryGiRP36mizchi5wacon3vfs8OpenFileE(self, entry) {
  const _bind = entry.prev;
  if (_bind === -1) {
    self.head = entry.next;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry.next;
  }
  const _bind$2 = entry.next;
  if (_bind$2 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$2;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPB3Map11shift__backGiRP36mizchi5wacon3vfs8OpenFileE(self, idx) {
  let _tmp = idx;
  while (true) {
    const cur = _tmp;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind = self.entries[next];
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPB3Map10set__entryGiRP36mizchi5wacon3vfs8OpenFileE(self, _x, cur);
          _tmp = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPB3Map18remove__with__hashGiRP36mizchi5wacon3vfs8OpenFileE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGiRP36mizchi5wacon3vfs8OpenFileE(self, _entry);
        _M0MPB3Map11shift__backGiRP36mizchi5wacon3vfs8OpenFileE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map6removeGiRP36mizchi5wacon3vfs8OpenFileE(self, key) {
  _M0MPB3Map18remove__with__hashGiRP36mizchi5wacon3vfs8OpenFileE(self, key, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map4iterGsiE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsiEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsiEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsiE(self) {
  return _M0MPB3Map4iterGsiE(self);
}
function _M0MPB5Iter24nextGsiE(self) {
  return _M0MPB4Iter4nextGUsiEE(self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC15bytes5Bytes11from__array(arr) {
  const len = arr.end - arr.start | 0;
  if (len === 0) {
    return $bytes_literal$0;
  }
  const result = _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(arr.buf, len, arr.start, 0, len);
  return result;
}
function _M0MPC15array5Array5clearGcE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0FPC28encoding4utf814encode_2einner(str, bom) {
  return _M0FPC28encoding4utf816encode__utf8__js(str.str, str.start, str.end - str.start | 0, bom);
}
function _M0FPC28encoding4utf821decode__lossy_2einner(bytes, ignore_bom) {
  return _M0FPC28encoding4utf823decode__utf8__lossy__js(bytes.buf, bytes.start, bytes.end - bytes.start | 0, !ignore_bom);
}
function _M0IP36mizchi5wacon3vfs9InodeTypePB2Eq5equal(_x_119, _x_120) {
  switch (_x_119) {
    case 0: {
      if (_x_120 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_120 === 1) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_120 === 2) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs3new() {
  const _bind = [];
  const root = new _M0TP36mizchi5wacon3vfs5Inode(1, $bytes_literal$0, "", _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined), 493);
  const _tmp = new _M0TPB5ArrayGRP36mizchi5wacon3vfs5InodeE([root], 1);
  const _bind$2 = [];
  return new _M0TP36mizchi5wacon3vfs3Vfs(_tmp, _M0MPB3Map3MapGiRP36mizchi5wacon3vfs8OpenFileE(new _M0TPB9ArrayViewGUiRP36mizchi5wacon3vfs8OpenFileEE(_bind$2, 0, 0), undefined), 10, 0);
}
function _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, parent, name) {
  const idx = self.inodes.len;
  const _bind = [];
  const inode = new _M0TP36mizchi5wacon3vfs5Inode(1, $bytes_literal$0, "", _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined), 493);
  _M0MPC15array5Array4pushGlE(self.inodes, inode);
  const _bind$2 = self.inodes;
  if (parent < 0 || parent >= _bind$2.len) {
    $panic();
  }
  _M0MPB3Map3setGsiE(_bind$2.buf[parent].children, name, idx);
  return idx;
}
function _M0MP36mizchi5wacon3vfs3Vfs6mkfile(self, parent, name, data) {
  const idx = self.inodes.len;
  const _bind = [];
  const inode = new _M0TP36mizchi5wacon3vfs5Inode(0, data, "", _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined), 420);
  _M0MPC15array5Array4pushGlE(self.inodes, inode);
  const _bind$2 = self.inodes;
  if (parent < 0 || parent >= _bind$2.len) {
    $panic();
  }
  _M0MPB3Map3setGsiE(_bind$2.buf[parent].children, name, idx);
  return idx;
}
function _M0MP36mizchi5wacon3vfs3Vfs11mkfile__str(self, parent, name, content) {
  return _M0MP36mizchi5wacon3vfs3Vfs6mkfile(self, parent, name, _M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(content, 0, content.length), false));
}
function _M0MP36mizchi5wacon3vfs3Vfs9mksymlink(self, parent, name, target) {
  const idx = self.inodes.len;
  const _bind = [];
  const inode = new _M0TP36mizchi5wacon3vfs5Inode(2, $bytes_literal$0, target, _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined), 511);
  _M0MPC15array5Array4pushGlE(self.inodes, inode);
  const _bind$2 = self.inodes;
  if (parent < 0 || parent >= _bind$2.len) {
    $panic();
  }
  _M0MPB3Map3setGsiE(_bind$2.buf[parent].children, name, idx);
  return idx;
}
function _M0FP36mizchi5wacon3vfs11split__path(path) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const current = new _M0TPB5ArrayGcE([], 0);
  const _bind = path.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = path.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = path.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 47) {
        if (current.len > 0) {
          _M0MPC15array5Array4pushGlE(parts, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(current.buf, 0, current.len)));
          _M0MPC15array5Array5clearGcE(current);
        }
      } else {
        _M0MPC15array5Array4pushGcE(current, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (current.len > 0) {
    _M0MPC15array5Array4pushGlE(parts, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(current.buf, 0, current.len)));
  }
  return parts;
}
function _M0MP36mizchi5wacon3vfs3Vfs13resolve__from(self, start, path, depth) {
  let _tmp = start;
  let _tmp$2 = path;
  let _tmp$3 = depth;
  while (true) {
    const start$2 = _tmp;
    const path$2 = _tmp$2;
    const depth$2 = _tmp$3;
    if (depth$2 > 16) {
      return undefined;
    }
    const parts = _M0FP36mizchi5wacon3vfs11split__path(path$2);
    let current;
    let _tmp$4;
    if (_M0MPC16string6String9to__array(path$2).len > 0) {
      const _bind = _M0MPC16string6String9to__array(path$2);
      if (0 >= _bind.len) {
        $panic();
      }
      _tmp$4 = _bind.buf[0] === 47;
    } else {
      _tmp$4 = false;
    }
    if (_tmp$4) {
      current = 0;
    } else {
      current = start$2;
    }
    const _bind = parts.len;
    const _bind$2 = parts.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind) {
        const part = _bind$2[_];
        _L: {
          if (part === "" || part === ".") {
            break _L;
          }
          if (part === "..") {
            current = 0;
            break _L;
          }
          const _bind$3 = self.inodes;
          const _bind$4 = current;
          if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
            $panic();
          }
          const inode = _bind$3.buf[_bind$4];
          if (_M0IP36mizchi5wacon3vfs9InodeTypePB2Eq5equal(inode.itype, 2)) {
            const _bind$5 = _M0MP36mizchi5wacon3vfs3Vfs13resolve__from(self, 0, inode.link_target, depth$2 + 1 | 0);
            if (_bind$5 === undefined) {
              return undefined;
            } else {
              const _Some = _bind$5;
              const _idx = _Some;
              current = _idx;
            }
          }
          const _bind$5 = self.inodes;
          const _bind$6 = current;
          if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
            $panic();
          }
          const inode$2 = _bind$5.buf[_bind$6];
          if (_M0IP016_24default__implPB2Eq10not__equalGRP36mizchi5wacon3vfs9InodeTypeE(inode$2.itype, 1)) {
            return undefined;
          }
          const _bind$7 = _M0MPB3Map3getGsiE(inode$2.children, part);
          if (_bind$7 === undefined) {
            return undefined;
          } else {
            const _Some = _bind$7;
            const _idx = _Some;
            current = _idx;
          }
          break _L;
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$3 = self.inodes;
    const _bind$4 = current;
    if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
      $panic();
    }
    const inode = _bind$3.buf[_bind$4];
    if (_M0IP36mizchi5wacon3vfs9InodeTypePB2Eq5equal(inode.itype, 2)) {
      _tmp = 0;
      _tmp$2 = inode.link_target;
      _tmp$3 = depth$2 + 1 | 0;
      continue;
    }
    return current;
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs7resolve(self, path) {
  return _M0MP36mizchi5wacon3vfs3Vfs13resolve__from(self, self.cwd, path, 0);
}
function _M0MP36mizchi5wacon3vfs3Vfs4open(self, dir_fd, path, flags) {
  const start = dir_fd === -100 ? self.cwd : dir_fd;
  const resolved = _M0MP36mizchi5wacon3vfs3Vfs13resolve__from(self, start, path, 0);
  if (resolved === undefined) {
    return -2;
  } else {
    const _Some = resolved;
    const _idx = _Some;
    const _bind = self.inodes;
    if (_idx < 0 || _idx >= _bind.len) {
      $panic();
    }
    const inode = _bind.buf[_idx];
    if ((flags & 65536) !== 0 && _M0IP016_24default__implPB2Eq10not__equalGRP36mizchi5wacon3vfs9InodeTypeE(inode.itype, 1)) {
      return -20;
    }
    const fd = self.next_fd;
    self.next_fd = self.next_fd + 1 | 0;
    _M0MPB3Map3setGiRP36mizchi5wacon3vfs8OpenFileE(self.fds, fd, new _M0TP36mizchi5wacon3vfs8OpenFile(_idx, 0, flags, false));
    return fd;
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs4read(self, fd, count) {
  const _bind = _M0MPB3Map3getGiRP36mizchi5wacon3vfs8OpenFileE(self.fds, fd);
  if (_bind === undefined) {
    return _M0MP36mizchi5wacon3vfs3Vfs4readN5tupleS749;
  } else {
    const _Some = _bind;
    const _of = _Some;
    const _bind$2 = self.inodes;
    const _bind$3 = _of.inode_idx;
    if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
      $panic();
    }
    const inode = _bind$2.buf[_bind$3];
    if (_M0IP016_24default__implPB2Eq10not__equalGRP36mizchi5wacon3vfs9InodeTypeE(inode.itype, 0)) {
      return _M0MP36mizchi5wacon3vfs3Vfs4readN5tupleS750;
    }
    const remaining = inode.data.length - _of.offset | 0;
    const to_read = count < remaining ? count : remaining;
    if (to_read <= 0) {
      return _M0MP36mizchi5wacon3vfs3Vfs4readN5tupleS751;
    }
    const buf = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < to_read) {
        const _tmp$2 = inode.data;
        const _tmp$3 = _of.offset + i | 0;
        _M0MPC15array5Array4pushGyE(buf, _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob());
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _of.offset = _of.offset + to_read | 0;
    return { _0: _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(buf.buf, 0, buf.len)), _1: to_read };
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs5close(self, fd) {
  if (_M0MPB3Map8containsGiRP36mizchi5wacon3vfs8OpenFileE(self.fds, fd)) {
    _M0MPB3Map6removeGiRP36mizchi5wacon3vfs8OpenFileE(self.fds, fd);
    return 0;
  } else {
    return -9;
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs5fstat(self, fd) {
  const _bind = _M0MPB3Map3getGiRP36mizchi5wacon3vfs8OpenFileE(self.fds, fd);
  if (_bind === undefined) {
    return _M0MP36mizchi5wacon3vfs3Vfs5fstatN5tupleS768;
  } else {
    const _Some = _bind;
    const _of = _Some;
    const _bind$2 = self.inodes;
    const _bind$3 = _of.inode_idx;
    if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
      $panic();
    }
    const inode = _bind$2.buf[_bind$3];
    const _bind$4 = inode.itype;
    let mode;
    switch (_bind$4) {
      case 0: {
        mode = 32768 | inode.mode;
        break;
      }
      case 1: {
        mode = 16384 | inode.mode;
        break;
      }
      default: {
        mode = 40960 | inode.mode;
      }
    }
    return { _0: 0, _1: mode, _2: inode.data.length };
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs4stat(self, path) {
  const _bind = _M0MP36mizchi5wacon3vfs3Vfs7resolve(self, path);
  if (_bind === undefined) {
    return _M0MP36mizchi5wacon3vfs3Vfs4statN5tupleS779;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const _bind$2 = self.inodes;
    if (_idx < 0 || _idx >= _bind$2.len) {
      $panic();
    }
    const inode = _bind$2.buf[_idx];
    const _bind$3 = inode.itype;
    let mode;
    switch (_bind$3) {
      case 0: {
        mode = 32768 | inode.mode;
        break;
      }
      case 1: {
        mode = 16384 | inode.mode;
        break;
      }
      default: {
        mode = 40960 | inode.mode;
      }
    }
    return { _0: 0, _1: mode, _2: inode.data.length };
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs7readdir(self, fd) {
  const _bind = _M0MPB3Map3getGiRP36mizchi5wacon3vfs8OpenFileE(self.fds, fd);
  if (_bind === undefined) {
    return new _M0TPB5ArrayGUsRP36mizchi5wacon3vfs9InodeTypeEE([], 0);
  } else {
    const _Some = _bind;
    const _of = _Some;
    const _bind$2 = self.inodes;
    const _bind$3 = _of.inode_idx;
    if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
      $panic();
    }
    const inode = _bind$2.buf[_bind$3];
    if (_M0IP016_24default__implPB2Eq10not__equalGRP36mizchi5wacon3vfs9InodeTypeE(inode.itype, 1)) {
      return new _M0TPB5ArrayGUsRP36mizchi5wacon3vfs9InodeTypeEE([], 0);
    }
    if (_of.dir_read) {
      return new _M0TPB5ArrayGUsRP36mizchi5wacon3vfs9InodeTypeEE([], 0);
    }
    _of.dir_read = true;
    const entries = new _M0TPB5ArrayGUsRP36mizchi5wacon3vfs9InodeTypeEE([], 0);
    const _it = _M0MPB3Map5iter2GsiE(inode.children);
    while (true) {
      const _bind$4 = _M0MPB5Iter24nextGsiE(_it);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some$2 = _bind$4;
        const _x = _Some$2;
        const _name = _x._0;
        const _idx = _x._1;
        const _bind$5 = self.inodes;
        if (_idx < 0 || _idx >= _bind$5.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGlE(entries, { _0: _name, _1: _bind$5.buf[_idx].itype });
        continue;
      }
    }
    return entries;
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs8readlink(self, path) {
  const parts = _M0FP36mizchi5wacon3vfs11split__path(path);
  let current;
  let _tmp;
  if (_M0MPC16string6String9to__array(path).len > 0) {
    const _bind = _M0MPC16string6String9to__array(path);
    if (0 >= _bind.len) {
      $panic();
    }
    _tmp = _bind.buf[0] === 47;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    current = 0;
  } else {
    current = self.cwd;
  }
  const _bind = parts.len - 1 | 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind) {
      _L: {
        if (i < 0 || i >= parts.len) {
          $panic();
        }
        const part = parts.buf[i];
        if (part === "" || part === ".") {
          break _L;
        }
        const _bind$2 = self.inodes;
        const _bind$3 = current;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        const _bind$4 = _M0MPB3Map3getGsiE(_bind$2.buf[_bind$3].children, part);
        if (_bind$4 === undefined) {
          return undefined;
        } else {
          const _Some = _bind$4;
          const _idx = _Some;
          current = _idx;
        }
        break _L;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (parts.len > 0) {
    const _bind$2 = parts.len - 1 | 0;
    if (_bind$2 < 0 || _bind$2 >= parts.len) {
      $panic();
    }
    const last = parts.buf[_bind$2];
    const _bind$3 = self.inodes;
    const _bind$4 = current;
    if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
      $panic();
    }
    const _bind$5 = _M0MPB3Map3getGsiE(_bind$3.buf[_bind$4].children, last);
    if (_bind$5 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$5;
      const _idx = _Some;
      const _bind$6 = self.inodes;
      if (_idx < 0 || _idx >= _bind$6.len) {
        $panic();
      }
      const inode = _bind$6.buf[_idx];
      return _M0IP36mizchi5wacon3vfs9InodeTypePB2Eq5equal(inode.itype, 2) ? inode.link_target : undefined;
    }
  } else {
    return undefined;
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs5lseek(self, fd, offset, whence) {
  const _bind = _M0MPB3Map3getGiRP36mizchi5wacon3vfs8OpenFileE(self.fds, fd);
  if (_bind === undefined) {
    return -9;
  } else {
    const _Some = _bind;
    const _of = _Some;
    const _bind$2 = self.inodes;
    const _bind$3 = _of.inode_idx;
    if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
      $panic();
    }
    const inode = _bind$2.buf[_bind$3];
    let new_offset;
    switch (whence) {
      case 0: {
        new_offset = offset;
        break;
      }
      case 1: {
        new_offset = _of.offset + offset | 0;
        break;
      }
      case 2: {
        new_offset = inode.data.length + offset | 0;
        break;
      }
      default: {
        return -22;
      }
    }
    _of.offset = new_offset;
    return new_offset;
  }
}
function _M0MP36mizchi5wacon3vfs3Vfs12init__alpine(self) {
  const bin = _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "bin");
  const dev = _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "dev");
  const etc = _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "etc");
  const proc = _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "proc");
  const proc_self = _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, proc, "self");
  const usr = _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "usr");
  const usr_bin = _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, usr, "bin");
  _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "tmp");
  _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "root");
  _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "var");
  _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "sys");
  _M0MP36mizchi5wacon3vfs3Vfs5mkdir(self, 0, "lib");
  let cmds_buf = ["sh", "ls", "cat", "echo", "uname", "env", "grep", "sed", "awk", "cp", "mv", "rm", "mkdir", "rmdir", "pwd", "id", "whoami", "hostname", "date", "wc", "head", "tail", "sort", "uniq", "tr", "true", "false", "yes", "seq", "expr", "test", "printf", "basename", "dirname"];
  let cmds_len = 34;
  const _bind = cmds_len;
  const _bind$2 = cmds_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cmd = _bind$2[_];
      _M0MP36mizchi5wacon3vfs3Vfs9mksymlink(self, bin, cmd, "/bin/busybox");
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP36mizchi5wacon3vfs3Vfs9mksymlink(self, usr_bin, "env", "/bin/busybox");
  _M0MP36mizchi5wacon3vfs3Vfs6mkfile(self, dev, "null", $bytes_literal$0);
  _M0MP36mizchi5wacon3vfs3Vfs6mkfile(self, dev, "zero", $bytes_literal$0);
  _M0MP36mizchi5wacon3vfs3Vfs11mkfile__str(self, dev, "tty", "");
  _M0MP36mizchi5wacon3vfs3Vfs11mkfile__str(self, etc, "passwd", "root:x:0:0:root:/root:/bin/sh\n");
  _M0MP36mizchi5wacon3vfs3Vfs11mkfile__str(self, etc, "group", "root:x:0:\n");
  _M0MP36mizchi5wacon3vfs3Vfs11mkfile__str(self, etc, "hostname", "wacon\n");
  _M0MP36mizchi5wacon3vfs3Vfs11mkfile__str(self, etc, "os-release", "NAME=\"Alpine Linux\"\nID=alpine\nVERSION_ID=3.21\nPRETTY_NAME=\"Alpine Linux v3.21 (wacon)\"\n");
  _M0MP36mizchi5wacon3vfs3Vfs9mksymlink(self, proc_self, "exe", "/bin/busybox");
  _M0MP36mizchi5wacon3vfs3Vfs11mkfile__str(self, proc_self, "cmdline", "busybox\u0000");
}
function _M0MP36mizchi5wacon4rv643Fpu3new() {
  return new _M0TP36mizchi5wacon4rv643Fpu($make_array_len_and_init(32, 0n), 0, 0);
}
function _M0MP36mizchi5wacon4rv643Cpu3new(mem_size) {
  return new _M0TP36mizchi5wacon4rv643Cpu($make_array_len_and_init(32, 0n), 0n, $makebytes(mem_size, 0), _M0MP36mizchi5wacon4rv643Fpu3new(), _M0MP36mizchi5wacon3vfs3Vfs3new(), "", false, 0, false, new _M0TPB5ArrayGlE([], 0), 18446744073709551615n, 0);
}
function _M0MP36mizchi5wacon4rv643Cpu11write__cstr(self, addr, s) {
  const bytes = _M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(s, 0, s.length), false);
  const base = Number(BigInt.asIntN(32, addr)) | 0;
  const _bind = bytes.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const _tmp$2 = self.memory;
      const _tmp$3 = base + i | 0;
      if (_tmp$3 >>> 0 < _tmp$2.length) {
        _tmp$2[_tmp$3] = i >>> 0 < bytes.length ? bytes[i] : $oob();
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$2 = self.memory;
  const _tmp$3 = base + bytes.length | 0;
  if (_tmp$3 >>> 0 < _tmp$2.length) {
    _tmp$2[_tmp$3] = 0;
  } else {
    $oob();
  }
}
function _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, addr, val) {
  const a = Number(BigInt.asIntN(32, addr)) | 0;
  if (a >= 0 && a < self.memory.length) {
    const _tmp = self.memory;
    if (a >>> 0 < _tmp.length) {
      _tmp[a] = (Number(BigInt.asIntN(32, BigInt.asUintN(64, val & 255n))) | 0) & 255;
    } else {
      $oob();
    }
    return;
  } else {
    return;
  }
}
function _M0FP36mizchi5wacon4rv6412write__field(cpu, addr, s) {
  const bytes = _M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(s, 0, s.length), false);
  const _bind = bytes.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      _M0MP36mizchi5wacon4rv643Cpu9store__u8(cpu, BigInt.asUintN(64, addr + BigInt.asUintN(64, BigInt(i))), BigInt.asUintN(64, BigInt(i >>> 0 < bytes.length ? bytes[i] : $oob())));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP36mizchi5wacon4rv643Cpu9store__u8(cpu, BigInt.asUintN(64, addr + BigInt.asUintN(64, BigInt(bytes.length))), 0n);
}
function _M0FP36mizchi5wacon4rv6414write__utsname(cpu, addr) {
  _M0FP36mizchi5wacon4rv6412write__field(cpu, addr, "Linux");
  _M0FP36mizchi5wacon4rv6412write__field(cpu, BigInt.asUintN(64, addr + 65n), "wacon");
  _M0FP36mizchi5wacon4rv6412write__field(cpu, BigInt.asUintN(64, addr + 130n), "6.1.0");
  _M0FP36mizchi5wacon4rv6412write__field(cpu, BigInt.asUintN(64, addr + 195n), "wacon rv64");
  _M0FP36mizchi5wacon4rv6412write__field(cpu, BigInt.asUintN(64, addr + 260n), "riscv64");
  _M0FP36mizchi5wacon4rv6412write__field(cpu, BigInt.asUintN(64, addr + 325n), "");
}
function _M0MP36mizchi5wacon4rv643Cpu9load__u32(self, addr) {
  const a = Number(BigInt.asIntN(32, addr)) | 0;
  const _tmp = self.memory;
  const _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(a >>> 0 < _tmp.length ? _tmp[a] : $oob())) & 255n);
  const _tmp$3 = self.memory;
  const _tmp$4 = a + 1 | 0;
  const _tmp$5 = BigInt.asUintN(64, _tmp$2 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob())) & 255n) << BigInt(8 & 63)));
  const _tmp$6 = self.memory;
  const _tmp$7 = a + 2 | 0;
  const _tmp$8 = BigInt.asUintN(64, _tmp$5 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$7 >>> 0 < _tmp$6.length ? _tmp$6[_tmp$7] : $oob())) & 255n) << BigInt(16 & 63)));
  const _tmp$9 = self.memory;
  const _tmp$10 = a + 3 | 0;
  return BigInt.asUintN(64, _tmp$8 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$10 >>> 0 < _tmp$9.length ? _tmp$9[_tmp$10] : $oob())) & 255n) << BigInt(24 & 63)));
}
function _M0MP36mizchi5wacon4rv643Cpu9load__u64(self, addr) {
  const lo = BigInt.asUintN(64, _M0MP36mizchi5wacon4rv643Cpu9load__u32(self, addr) & 4294967295n);
  const hi = BigInt.asUintN(64, _M0MP36mizchi5wacon4rv643Cpu9load__u32(self, BigInt.asUintN(64, addr + 4n)) & 4294967295n);
  return BigInt.asUintN(64, lo | BigInt.asUintN(64, hi << BigInt(32 & 63)));
}
function _M0MP36mizchi5wacon4rv643Cpu13read__cstring(self, addr) {
  const bytes = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
  let i = 0;
  while (true) {
    const base = (Number(BigInt.asIntN(32, addr)) | 0) + i | 0;
    if (base >= self.memory.length) {
      break;
    }
    const _tmp = self.memory;
    const b = base >>> 0 < _tmp.length ? _tmp[base] : $oob();
    if (b === 0) {
      break;
    }
    _M0MPC15array5Array4pushGyE(bytes, b);
    i = i + 1 | 0;
    if (i > 4096) {
      break;
    }
    continue;
  }
  const _bind = _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(bytes.buf, 0, bytes.len));
  return _M0FPC28encoding4utf821decode__lossy_2einner(new _M0TPC15bytes9BytesView(_bind, 0, _bind.length), false);
}
function _M0MP36mizchi5wacon4rv643Cpu12read__string(self, addr, len) {
  const bytes = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
  const base = Number(BigInt.asIntN(32, addr)) | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if ((base + i | 0) < self.memory.length) {
        const _tmp$2 = self.memory;
        const _tmp$3 = base + i | 0;
        _M0MPC15array5Array4pushGyE(bytes, _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob());
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(bytes.buf, 0, bytes.len));
  return _M0FPC28encoding4utf821decode__lossy_2einner(new _M0TPC15bytes9BytesView(_bind, 0, _bind.length), false);
}
function _M0MP36mizchi5wacon4rv643Cpu10store__u16(self, addr, val) {
  const a = Number(BigInt.asIntN(32, addr)) | 0;
  const _tmp = self.memory;
  if (a >>> 0 < _tmp.length) {
    _tmp[a] = (Number(BigInt.asIntN(32, BigInt.asUintN(64, val & 255n))) | 0) & 255;
  } else {
    $oob();
  }
  const _tmp$2 = self.memory;
  const _tmp$3 = a + 1 | 0;
  if (_tmp$3 >>> 0 < _tmp$2.length) {
    _tmp$2[_tmp$3] = (Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, val) >> BigInt(8 & 63)) & 255n))) | 0) & 255;
  } else {
    $oob();
  }
}
function _M0MP36mizchi5wacon4rv643Cpu10store__u32(self, addr, val) {
  const a = Number(BigInt.asIntN(32, addr)) | 0;
  const _tmp = self.memory;
  if (a >>> 0 < _tmp.length) {
    _tmp[a] = (Number(BigInt.asIntN(32, BigInt.asUintN(64, val & 255n))) | 0) & 255;
  } else {
    $oob();
  }
  const _tmp$2 = self.memory;
  const _tmp$3 = a + 1 | 0;
  if (_tmp$3 >>> 0 < _tmp$2.length) {
    _tmp$2[_tmp$3] = (Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, val) >> BigInt(8 & 63)) & 255n))) | 0) & 255;
  } else {
    $oob();
  }
  const _tmp$4 = self.memory;
  const _tmp$5 = a + 2 | 0;
  if (_tmp$5 >>> 0 < _tmp$4.length) {
    _tmp$4[_tmp$5] = (Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, val) >> BigInt(16 & 63)) & 255n))) | 0) & 255;
  } else {
    $oob();
  }
  const _tmp$6 = self.memory;
  const _tmp$7 = a + 3 | 0;
  if (_tmp$7 >>> 0 < _tmp$6.length) {
    _tmp$6[_tmp$7] = (Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, val) >> BigInt(24 & 63)) & 255n))) | 0) & 255;
  } else {
    $oob();
  }
}
function _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, addr, val) {
  _M0MP36mizchi5wacon4rv643Cpu10store__u32(self, addr, val);
  _M0MP36mizchi5wacon4rv643Cpu10store__u32(self, BigInt.asUintN(64, addr + 4n), BigInt.asUintN(64, BigInt.asUintN(64, val) >> BigInt(32 & 63)));
}
function _M0MP36mizchi5wacon4rv643Cpu15sys__getdents64(self, fd, buf, buf_size) {
  const entries = _M0MP36mizchi5wacon3vfs3Vfs7readdir(self.vfs, fd);
  if (entries.len === 0) {
    return 0;
  }
  let offset = 0;
  const _bind = entries.len;
  const _bind$2 = entries.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const entry = _bind$2[i];
      const _name = entry._0;
      const _itype = entry._1;
      const name_bytes = _M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(_name, 0, _name.length), false);
      const reclen = (19 + name_bytes.length | 0) + 1 | 0;
      const reclen$2 = reclen + 7 & -8;
      if ((offset + reclen$2 | 0) > buf_size) {
        break;
      }
      const base = BigInt.asUintN(64, buf + BigInt.asUintN(64, BigInt(offset)));
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, base, BigInt.asUintN(64, BigInt(i + 1 | 0)));
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, BigInt.asUintN(64, base + 8n), BigInt.asUintN(64, BigInt(i + 1 | 0)));
      _M0MP36mizchi5wacon4rv643Cpu10store__u16(self, BigInt.asUintN(64, base + 16n), BigInt.asUintN(64, BigInt(reclen$2)));
      let d_type;
      switch (_itype) {
        case 0: {
          d_type = 8;
          break;
        }
        case 1: {
          d_type = 4;
          break;
        }
        default: {
          d_type = 10;
        }
      }
      _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, BigInt.asUintN(64, base + 18n), BigInt.asUintN(64, BigInt(d_type)));
      const _bind$3 = name_bytes.length;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < _bind$3) {
          _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, BigInt.asUintN(64, BigInt.asUintN(64, base + 19n) + BigInt.asUintN(64, BigInt(j))), BigInt.asUintN(64, BigInt(j >>> 0 < name_bytes.length ? name_bytes[j] : $oob())));
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, BigInt.asUintN(64, BigInt.asUintN(64, base + 19n) + BigInt.asUintN(64, BigInt(name_bytes.length))), 0n);
      offset = offset + reclen$2 | 0;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return offset;
}
function _M0MP36mizchi5wacon4rv643Cpu11write__stat(self, addr, mode, size) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 128) {
      _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, BigInt.asUintN(64, addr + BigInt.asUintN(64, BigInt(i))), 0n);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, BigInt.asUintN(64, addr + 8n), 1n);
  _M0MP36mizchi5wacon4rv643Cpu10store__u32(self, BigInt.asUintN(64, addr + 16n), BigInt.asUintN(64, BigInt(mode)));
  _M0MP36mizchi5wacon4rv643Cpu10store__u32(self, BigInt.asUintN(64, addr + 20n), 1n);
  _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, BigInt.asUintN(64, addr + 48n), BigInt.asUintN(64, BigInt(size)));
}
function _M0MP36mizchi5wacon4rv643Cpu13handle__ecall(self) {
  const _tmp = self.regs;
  const num = 17 >>> 0 < _tmp.length ? _tmp[17] : $oob();
  const _tmp$2 = self.regs;
  const a0 = 10 >>> 0 < _tmp$2.length ? _tmp$2[10] : $oob();
  const _tmp$3 = self.regs;
  const a1 = 11 >>> 0 < _tmp$3.length ? _tmp$3[11] : $oob();
  const _tmp$4 = self.regs;
  const a2 = 12 >>> 0 < _tmp$4.length ? _tmp$4[12] : $oob();
  if (self.trace_syscalls) {
    _M0MPC15array5Array4pushGlE(self.syscall_trace, num);
  }
  if (BigInt.asUintN(64, num) === BigInt.asUintN(64, self.last_syscall)) {
    self.repeat_count = self.repeat_count + 1 | 0;
    if (self.repeat_count > 100) {
      self.halted = true;
      return undefined;
    }
  } else {
    self.last_syscall = num;
    self.repeat_count = 0;
  }
  _L: {
    _L$2: {
      switch (num) {
        case 0n: {
          break _L$2;
        }
        case 1n: {
          break _L$2;
        }
        case 2n: {
          break _L$2;
        }
        case 3n: {
          break _L$2;
        }
        case 4n: {
          break _L$2;
        }
        case 103n: {
          break _L;
        }
        case 107n: {
          break _L;
        }
        case 110n: {
          break _L;
        }
        case 25n: {
          const _tmp$5 = self.regs;
          if (10 >>> 0 < _tmp$5.length) {
            _tmp$5[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 29n: {
          if (BigInt.asUintN(64, a1) === BigInt.asUintN(64, 21523n)) {
            _M0MP36mizchi5wacon4rv643Cpu10store__u16(self, a2, 24n);
            _M0MP36mizchi5wacon4rv643Cpu10store__u16(self, BigInt.asUintN(64, a2 + 2n), 80n);
            _M0MP36mizchi5wacon4rv643Cpu10store__u16(self, BigInt.asUintN(64, a2 + 4n), 0n);
            _M0MP36mizchi5wacon4rv643Cpu10store__u16(self, BigInt.asUintN(64, a2 + 6n), 0n);
            const _tmp$6 = self.regs;
            if (10 >>> 0 < _tmp$6.length) {
              _tmp$6[10] = 0n;
            } else {
              $oob();
            }
            return;
          } else {
            const _tmp$6 = self.regs;
            if (10 >>> 0 < _tmp$6.length) {
              _tmp$6[10] = 18446744073709551591n;
            } else {
              $oob();
            }
            return;
          }
        }
        case 35n: {
          const _tmp$6 = self.regs;
          if (10 >>> 0 < _tmp$6.length) {
            _tmp$6[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 48n: {
          const path = _M0MP36mizchi5wacon4rv643Cpu13read__cstring(self, a1);
          const _bind = _M0MP36mizchi5wacon3vfs3Vfs4stat(self.vfs, path);
          const _err = _bind._0;
          const _tmp$7 = self.regs;
          if (10 >>> 0 < _tmp$7.length) {
            _tmp$7[10] = BigInt.asUintN(64, BigInt(_err));
          } else {
            $oob();
          }
          return;
        }
        case 56n: {
          const dirfd = Number(BigInt.asIntN(32, a0)) | 0;
          const path$2 = _M0MP36mizchi5wacon4rv643Cpu13read__cstring(self, a1);
          const flags = Number(BigInt.asIntN(32, a2)) | 0;
          const fd = _M0MP36mizchi5wacon3vfs3Vfs4open(self.vfs, dirfd, path$2, flags);
          const _tmp$8 = self.regs;
          if (10 >>> 0 < _tmp$8.length) {
            _tmp$8[10] = BigInt.asUintN(64, BigInt(fd));
          } else {
            $oob();
          }
          return;
        }
        case 57n: {
          const fd$2 = Number(BigInt.asIntN(32, a0)) | 0;
          if (fd$2 > 2) {
            const _tmp$9 = self.regs;
            if (10 >>> 0 < _tmp$9.length) {
              _tmp$9[10] = BigInt.asUintN(64, BigInt(_M0MP36mizchi5wacon3vfs3Vfs5close(self.vfs, fd$2)));
            } else {
              $oob();
            }
            return;
          } else {
            const _tmp$9 = self.regs;
            if (10 >>> 0 < _tmp$9.length) {
              _tmp$9[10] = 0n;
            } else {
              $oob();
            }
            return;
          }
        }
        case 61n: {
          const fd$3 = Number(BigInt.asIntN(32, a0)) | 0;
          const buf_size = Number(BigInt.asIntN(32, a2)) | 0;
          const _tmp$9 = self.regs;
          if (10 >>> 0 < _tmp$9.length) {
            _tmp$9[10] = BigInt.asUintN(64, BigInt(_M0MP36mizchi5wacon4rv643Cpu15sys__getdents64(self, fd$3, a1, buf_size)));
          } else {
            $oob();
          }
          return;
        }
        case 62n: {
          const fd$4 = Number(BigInt.asIntN(32, a0)) | 0;
          const offset = Number(BigInt.asIntN(32, a1)) | 0;
          const whence = Number(BigInt.asIntN(32, a2)) | 0;
          const _tmp$10 = self.regs;
          if (10 >>> 0 < _tmp$10.length) {
            _tmp$10[10] = BigInt.asUintN(64, BigInt(_M0MP36mizchi5wacon3vfs3Vfs5lseek(self.vfs, fd$4, offset, whence)));
          } else {
            $oob();
          }
          return;
        }
        case 63n: {
          const fd$5 = Number(BigInt.asIntN(32, a0)) | 0;
          if (fd$5 === 0) {
            const _tmp$11 = self.regs;
            if (10 >>> 0 < _tmp$11.length) {
              _tmp$11[10] = 0n;
            } else {
              $oob();
            }
            return;
          } else {
            const count = Number(BigInt.asIntN(32, a2)) | 0;
            const _bind$2 = _M0MP36mizchi5wacon3vfs3Vfs4read(self.vfs, fd$5, count);
            const _data = _bind$2._0;
            const _n = _bind$2._1;
            if (_n > 0) {
              let _tmp$11 = 0;
              while (true) {
                const i = _tmp$11;
                if (i < _n) {
                  _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, BigInt.asUintN(64, a1 + BigInt.asUintN(64, BigInt(i))), BigInt.asUintN(64, BigInt(i >>> 0 < _data.length ? _data[i] : $oob())));
                  _tmp$11 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
            const _tmp$11 = self.regs;
            if (10 >>> 0 < _tmp$11.length) {
              _tmp$11[10] = BigInt.asUintN(64, BigInt(_n));
            } else {
              $oob();
            }
            return;
          }
        }
        case 64n: {
          const count = Number(BigInt.asIntN(32, a2)) | 0;
          if (BigInt.asUintN(64, a0) === BigInt.asUintN(64, 1n) || BigInt.asUintN(64, a0) === BigInt.asUintN(64, 2n)) {
            const text = _M0MP36mizchi5wacon4rv643Cpu12read__string(self, a1, count);
            self.stdout = `${self.stdout}${text}`;
          }
          const _tmp$11 = self.regs;
          if (10 >>> 0 < _tmp$11.length) {
            _tmp$11[10] = a2;
          } else {
            $oob();
          }
          return;
        }
        case 66n: {
          const iovcnt = Number(BigInt.asIntN(32, a2)) | 0;
          let total = 0n;
          let _tmp$12 = 0;
          while (true) {
            const i = _tmp$12;
            if (i < iovcnt) {
              const iov_addr = BigInt.asUintN(64, a1 + BigInt.asUintN(64, BigInt(Math.imul(i, 16) | 0)));
              const buf = _M0MP36mizchi5wacon4rv643Cpu9load__u64(self, iov_addr);
              const len = _M0MP36mizchi5wacon4rv643Cpu9load__u64(self, BigInt.asUintN(64, iov_addr + 8n));
              if (BigInt.asUintN(64, a0) === BigInt.asUintN(64, 1n) || BigInt.asUintN(64, a0) === BigInt.asUintN(64, 2n)) {
                const text = _M0MP36mizchi5wacon4rv643Cpu12read__string(self, buf, Number(BigInt.asIntN(32, len)) | 0);
                self.stdout = `${self.stdout}${text}`;
              }
              total = BigInt.asUintN(64, total + len);
              _tmp$12 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$13 = self.regs;
          if (10 >>> 0 < _tmp$13.length) {
            _tmp$13[10] = total;
          } else {
            $oob();
          }
          return;
        }
        case 73n: {
          const _tmp$14 = self.regs;
          if (10 >>> 0 < _tmp$14.length) {
            _tmp$14[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 78n: {
          const path$3 = _M0MP36mizchi5wacon4rv643Cpu13read__cstring(self, a1);
          const _bind$2 = _M0MP36mizchi5wacon3vfs3Vfs8readlink(self.vfs, path$3);
          if (_bind$2 === undefined) {
            const _tmp$15 = self.regs;
            if (10 >>> 0 < _tmp$15.length) {
              _tmp$15[10] = 18446744073709551614n;
            } else {
              $oob();
            }
            return;
          } else {
            const _Some = _bind$2;
            const _target = _Some;
            const bytes = _M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(_target, 0, _target.length), false);
            const len = bytes.length < (Number(BigInt.asIntN(32, a2)) | 0) ? bytes.length : Number(BigInt.asIntN(32, a2)) | 0;
            let _tmp$15 = 0;
            while (true) {
              const i = _tmp$15;
              if (i < len) {
                const _tmp$16 = self.regs;
                _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, BigInt.asUintN(64, (10 >>> 0 < _tmp$16.length ? _tmp$16[10] : $oob()) + BigInt.asUintN(64, BigInt(i))), BigInt.asUintN(64, BigInt(i >>> 0 < bytes.length ? bytes[i] : $oob())));
                _tmp$15 = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _tmp$16 = self.regs;
            const bufsiz = Number(BigInt.asIntN(32, 13 >>> 0 < _tmp$16.length ? _tmp$16[13] : $oob())) | 0;
            const write_len = bytes.length < bufsiz ? bytes.length : bufsiz;
            let _tmp$17 = 0;
            while (true) {
              const i = _tmp$17;
              if (i < write_len) {
                _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, BigInt.asUintN(64, a2 + BigInt.asUintN(64, BigInt(i))), BigInt.asUintN(64, BigInt(i >>> 0 < bytes.length ? bytes[i] : $oob())));
                _tmp$17 = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _tmp$18 = self.regs;
            if (10 >>> 0 < _tmp$18.length) {
              _tmp$18[10] = BigInt.asUintN(64, BigInt(write_len));
            } else {
              $oob();
            }
            return;
          }
        }
        case 79n: {
          const path$4 = _M0MP36mizchi5wacon4rv643Cpu13read__cstring(self, a1);
          const _bind$3 = _M0MP36mizchi5wacon3vfs3Vfs4stat(self.vfs, path$4);
          const _err$2 = _bind$3._0;
          const _mode = _bind$3._1;
          const _size = _bind$3._2;
          if (_err$2 === 0) {
            _M0MP36mizchi5wacon4rv643Cpu11write__stat(self, a2, _mode, _size);
          }
          const _tmp$15 = self.regs;
          if (10 >>> 0 < _tmp$15.length) {
            _tmp$15[10] = BigInt.asUintN(64, BigInt(_err$2));
          } else {
            $oob();
          }
          return;
        }
        case 80n: {
          const fd$6 = Number(BigInt.asIntN(32, a0)) | 0;
          const _bind$4 = _M0MP36mizchi5wacon3vfs3Vfs5fstat(self.vfs, fd$6);
          const _err$3 = _bind$4._0;
          const _mode$2 = _bind$4._1;
          const _size$2 = _bind$4._2;
          if (_err$3 === 0) {
            _M0MP36mizchi5wacon4rv643Cpu11write__stat(self, a1, _mode$2, _size$2);
          }
          const _tmp$16 = self.regs;
          if (10 >>> 0 < _tmp$16.length) {
            _tmp$16[10] = BigInt.asUintN(64, BigInt(_err$3));
          } else {
            $oob();
          }
          return;
        }
        case 93n: {
          self.exit_code = Number(BigInt.asIntN(32, a0)) | 0;
          self.halted = true;
          return;
        }
        case 94n: {
          self.exit_code = Number(BigInt.asIntN(32, a0)) | 0;
          self.halted = true;
          return;
        }
        case 96n: {
          const _tmp$17 = self.regs;
          if (10 >>> 0 < _tmp$17.length) {
            _tmp$17[10] = 1n;
          } else {
            $oob();
          }
          return;
        }
        case 99n: {
          const _tmp$18 = self.regs;
          if (10 >>> 0 < _tmp$18.length) {
            _tmp$18[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 113n: {
          _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, a1, 0n);
          _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, BigInt.asUintN(64, a1 + 8n), 0n);
          const _tmp$19 = self.regs;
          if (10 >>> 0 < _tmp$19.length) {
            _tmp$19[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 124n: {
          const _tmp$20 = self.regs;
          if (10 >>> 0 < _tmp$20.length) {
            _tmp$20[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 131n: {
          const _tmp$21 = self.regs;
          if (10 >>> 0 < _tmp$21.length) {
            _tmp$21[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 132n: {
          const _tmp$22 = self.regs;
          if (10 >>> 0 < _tmp$22.length) {
            _tmp$22[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 134n: {
          const _tmp$23 = self.regs;
          if (10 >>> 0 < _tmp$23.length) {
            _tmp$23[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 135n: {
          const _tmp$24 = self.regs;
          if (10 >>> 0 < _tmp$24.length) {
            _tmp$24[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 160n: {
          _M0FP36mizchi5wacon4rv6414write__utsname(self, a0);
          const _tmp$25 = self.regs;
          if (10 >>> 0 < _tmp$25.length) {
            _tmp$25[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 172n: {
          const _tmp$26 = self.regs;
          if (10 >>> 0 < _tmp$26.length) {
            _tmp$26[10] = 1n;
          } else {
            $oob();
          }
          return;
        }
        case 173n: {
          const _tmp$27 = self.regs;
          if (10 >>> 0 < _tmp$27.length) {
            _tmp$27[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 174n: {
          const _tmp$28 = self.regs;
          if (10 >>> 0 < _tmp$28.length) {
            _tmp$28[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 175n: {
          const _tmp$29 = self.regs;
          if (10 >>> 0 < _tmp$29.length) {
            _tmp$29[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 176n: {
          const _tmp$30 = self.regs;
          if (10 >>> 0 < _tmp$30.length) {
            _tmp$30[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 177n: {
          const _tmp$31 = self.regs;
          if (10 >>> 0 < _tmp$31.length) {
            _tmp$31[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 178n: {
          const _tmp$32 = self.regs;
          if (10 >>> 0 < _tmp$32.length) {
            _tmp$32[10] = 1n;
          } else {
            $oob();
          }
          return;
        }
        case 179n: {
          const _tmp$33 = self.regs;
          if (10 >>> 0 < _tmp$33.length) {
            _tmp$33[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 214n: {
          const _tmp$34 = self.regs;
          if (10 >>> 0 < _tmp$34.length) {
            _tmp$34[10] = a0;
          } else {
            $oob();
          }
          return;
        }
        case 215n: {
          const _tmp$35 = self.regs;
          if (10 >>> 0 < _tmp$35.length) {
            _tmp$35[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 222n: {
          const result = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(self.memory.length)) - 1048576n) & 18446744073709547520n) - a1);
          const _tmp$36 = self.regs;
          if (10 >>> 0 < _tmp$36.length) {
            _tmp$36[10] = result;
          } else {
            $oob();
          }
          return;
        }
        case 226n: {
          const _tmp$37 = self.regs;
          if (10 >>> 0 < _tmp$37.length) {
            _tmp$37[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 261n: {
          const _tmp$38 = self.regs;
          if (10 >>> 0 < _tmp$38.length) {
            _tmp$38[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 278n: {
          const count$2 = Number(BigInt.asIntN(32, a1)) | 0;
          let _tmp$39 = 0;
          while (true) {
            const i = _tmp$39;
            if (i < count$2) {
              _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, BigInt.asUintN(64, a0 + BigInt.asUintN(64, BigInt(i))), 0n);
              _tmp$39 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$40 = self.regs;
          if (10 >>> 0 < _tmp$40.length) {
            _tmp$40[10] = a1;
          } else {
            $oob();
          }
          return;
        }
        case 259n: {
          const _tmp$41 = self.regs;
          if (10 >>> 0 < _tmp$41.length) {
            _tmp$41[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        case 283n: {
          const _tmp$42 = self.regs;
          if (10 >>> 0 < _tmp$42.length) {
            _tmp$42[10] = 0n;
          } else {
            $oob();
          }
          return;
        }
        default: {
          const _tmp$43 = self.regs;
          if (10 >>> 0 < _tmp$43.length) {
            _tmp$43[10] = 18446744073709551578n;
          } else {
            $oob();
          }
          return;
        }
      }
    }
    const _tmp$5 = self.regs;
    if (10 >>> 0 < _tmp$5.length) {
      _tmp$5[10] = 0n;
    } else {
      $oob();
    }
    return;
  }
  const _tmp$5 = self.regs;
  if (10 >>> 0 < _tmp$5.length) {
    _tmp$5[10] = 0n;
  } else {
    $oob();
  }
}
function _M0FP36mizchi5wacon4rv6410expand__q0(inst, funct3) {
  switch (funct3) {
    case 0: {
      const _p = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63));
      const rd = BigInt.asUintN(64, BigInt.asUintN(64, _p & 7n) + 8n);
      const b3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 1n);
      const b2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(6 & 63)) & 1n);
      const b9_6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 15n);
      const b5_4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(11 & 63)) & 3n);
      const nzuimm = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b2 << BigInt(2 & 63)) | BigInt.asUintN(64, b3 << BigInt(3 & 63))) | BigInt.asUintN(64, b5_4 << BigInt(4 & 63))) | BigInt.asUintN(64, b9_6 << BigInt(6 & 63)));
      if (BigInt.asUintN(64, nzuimm) === BigInt.asUintN(64, 0n)) {
        return undefined;
      }
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 19n | BigInt.asUintN(64, rd << BigInt(7 & 63))) | 0n) | 65536n) | BigInt.asUintN(64, nzuimm << BigInt(20 & 63)));
    }
    case 2: {
      const _p$2 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63));
      const rd$2 = BigInt.asUintN(64, BigInt.asUintN(64, _p$2 & 7n) + 8n);
      const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63));
      const rs1 = BigInt.asUintN(64, BigInt.asUintN(64, _p$3 & 7n) + 8n);
      const b6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 1n);
      const b2$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(6 & 63)) & 1n);
      const b5_3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(10 & 63)) & 7n);
      const offset = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b2$2 << BigInt(2 & 63)) | BigInt.asUintN(64, b5_3 << BigInt(3 & 63))) | BigInt.asUintN(64, b6 << BigInt(6 & 63)));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 3n | BigInt.asUintN(64, rd$2 << BigInt(7 & 63))) | 8192n) | BigInt.asUintN(64, rs1 << BigInt(15 & 63))) | BigInt.asUintN(64, offset << BigInt(20 & 63)));
    }
    case 3: {
      const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63));
      const rd$3 = BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 7n) + 8n);
      const _p$5 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63));
      const rs1$2 = BigInt.asUintN(64, BigInt.asUintN(64, _p$5 & 7n) + 8n);
      const b7_6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 3n);
      const b5_3$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(10 & 63)) & 7n);
      const offset$2 = BigInt.asUintN(64, BigInt.asUintN(64, b5_3$2 << BigInt(3 & 63)) | BigInt.asUintN(64, b7_6 << BigInt(6 & 63)));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 3n | BigInt.asUintN(64, rd$3 << BigInt(7 & 63))) | 12288n) | BigInt.asUintN(64, rs1$2 << BigInt(15 & 63))) | BigInt.asUintN(64, offset$2 << BigInt(20 & 63)));
    }
    case 6: {
      const _p$6 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63));
      const rs2 = BigInt.asUintN(64, BigInt.asUintN(64, _p$6 & 7n) + 8n);
      const _p$7 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63));
      const rs1$3 = BigInt.asUintN(64, BigInt.asUintN(64, _p$7 & 7n) + 8n);
      const b6$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 1n);
      const b2$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(6 & 63)) & 1n);
      const b5_3$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(10 & 63)) & 7n);
      const offset$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b2$3 << BigInt(2 & 63)) | BigInt.asUintN(64, b5_3$3 << BigInt(3 & 63))) | BigInt.asUintN(64, b6$2 << BigInt(6 & 63)));
      const imm4_0 = BigInt.asUintN(64, offset$3 & 31n);
      const imm11_5 = BigInt.asUintN(64, BigInt.asUintN(64, offset$3) >> BigInt(5 & 63));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 35n | BigInt.asUintN(64, imm4_0 << BigInt(7 & 63))) | 8192n) | BigInt.asUintN(64, rs1$3 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2 << BigInt(20 & 63))) | BigInt.asUintN(64, imm11_5 << BigInt(25 & 63)));
    }
    case 7: {
      const _p$8 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63));
      const rs2$2 = BigInt.asUintN(64, BigInt.asUintN(64, _p$8 & 7n) + 8n);
      const _p$9 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63));
      const rs1$4 = BigInt.asUintN(64, BigInt.asUintN(64, _p$9 & 7n) + 8n);
      const b7_6$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 3n);
      const b5_3$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(10 & 63)) & 7n);
      const offset$4 = BigInt.asUintN(64, BigInt.asUintN(64, b5_3$4 << BigInt(3 & 63)) | BigInt.asUintN(64, b7_6$2 << BigInt(6 & 63)));
      const imm4_0$2 = BigInt.asUintN(64, offset$4 & 31n);
      const imm11_5$2 = BigInt.asUintN(64, BigInt.asUintN(64, offset$4) >> BigInt(5 & 63));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 35n | BigInt.asUintN(64, imm4_0$2 << BigInt(7 & 63))) | 12288n) | BigInt.asUintN(64, rs1$4 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2$2 << BigInt(20 & 63))) | BigInt.asUintN(64, imm11_5$2 << BigInt(25 & 63)));
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP36mizchi5wacon4rv649sign__ext(val, bit) {
  const mask = BigInt.asUintN(64, 1n << BigInt(bit & 63));
  return BigInt.asUintN(64, BigInt.asUintN(64, val & mask)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, val | BigInt.asUintN(64, 18446744073709551615n << BigInt(bit & 63))) : val;
}
function _M0FP36mizchi5wacon4rv6410expand__q1(inst, funct3) {
  switch (funct3) {
    case 0: {
      const rd = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
      const b5 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const b4_0 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
      const imm = _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, b4_0 | BigInt.asUintN(64, b5 << BigInt(5 & 63))), 5);
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 19n | BigInt.asUintN(64, rd << BigInt(7 & 63))) | 0n) | BigInt.asUintN(64, rd << BigInt(15 & 63))) | BigInt.asUintN(64, BigInt.asUintN(64, imm & 4095n) << BigInt(20 & 63)));
    }
    case 1: {
      const rd$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
      const b5$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const b4_0$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
      const imm$2 = _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, b4_0$2 | BigInt.asUintN(64, b5$2 << BigInt(5 & 63))), 5);
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 27n | BigInt.asUintN(64, rd$2 << BigInt(7 & 63))) | 0n) | BigInt.asUintN(64, rd$2 << BigInt(15 & 63))) | BigInt.asUintN(64, BigInt.asUintN(64, imm$2 & 4095n) << BigInt(20 & 63)));
    }
    case 2: {
      const rd$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
      const b5$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const b4_0$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
      const imm$3 = _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, b4_0$3 | BigInt.asUintN(64, b5$3 << BigInt(5 & 63))), 5);
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 19n | BigInt.asUintN(64, rd$3 << BigInt(7 & 63))) | 0n) | 0n) | BigInt.asUintN(64, BigInt.asUintN(64, imm$3 & 4095n) << BigInt(20 & 63)));
    }
    case 3: {
      const rd$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
      if (BigInt.asUintN(64, rd$4) === BigInt.asUintN(64, 2n)) {
        const b5$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 1n);
        const b8_7 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(3 & 63)) & 3n);
        const b6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 1n);
        const b4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(6 & 63)) & 1n);
        const b9 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
        const nzimm = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b4 << BigInt(4 & 63)) | BigInt.asUintN(64, b5$4 << BigInt(5 & 63))) | BigInt.asUintN(64, b6 << BigInt(6 & 63))) | BigInt.asUintN(64, b8_7 << BigInt(7 & 63))) | BigInt.asUintN(64, b9 << BigInt(9 & 63)));
        const nzimm$2 = _M0FP36mizchi5wacon4rv649sign__ext(nzimm, 9);
        return BigInt.asUintN(64, 65811n | BigInt.asUintN(64, BigInt.asUintN(64, nzimm$2 & 4095n) << BigInt(20 & 63)));
      } else {
        const b5$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
        const b4_0$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
        const nzimm = _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, b4_0$4 | BigInt.asUintN(64, b5$4 << BigInt(5 & 63))), 5);
        return BigInt.asUintN(64, BigInt.asUintN(64, 55n | BigInt.asUintN(64, rd$4 << BigInt(7 & 63))) | BigInt.asUintN(64, BigInt.asUintN(64, nzimm & 1048575n) << BigInt(12 & 63)));
      }
    }
    case 4: {
      const funct2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(10 & 63)) & 3n))) | 0;
      const _p = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63));
      const rd$5 = BigInt.asUintN(64, BigInt.asUintN(64, _p & 7n) + 8n);
      switch (funct2) {
        case 0: {
          const b5$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
          const b4_0$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
          const shamt = BigInt.asUintN(64, b4_0$4 | BigInt.asUintN(64, b5$4 << BigInt(5 & 63)));
          return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 19n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 20480n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, shamt << BigInt(20 & 63)));
        }
        case 1: {
          const b5$5 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
          const b4_0$5 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
          const shamt$2 = BigInt.asUintN(64, b4_0$5 | BigInt.asUintN(64, b5$5 << BigInt(5 & 63)));
          return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 19n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 20480n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, shamt$2 << BigInt(20 & 63))) | 1073741824n);
        }
        case 2: {
          const b5$6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
          const b4_0$6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
          const imm$4 = _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, b4_0$6 | BigInt.asUintN(64, b5$6 << BigInt(5 & 63))), 5);
          return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 19n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 28672n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, BigInt.asUintN(64, imm$4 & 4095n) << BigInt(20 & 63)));
        }
        case 3: {
          const _p$2 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63));
          const rs2 = BigInt.asUintN(64, BigInt.asUintN(64, _p$2 & 7n) + 8n);
          const funct1 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n))) | 0;
          const funct2b = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 3n))) | 0;
          _L: {
            switch (funct1) {
              case 0: {
                switch (funct2b) {
                  case 0: {
                    return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 51n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 0n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2 << BigInt(20 & 63))) | 1073741824n);
                  }
                  case 1: {
                    return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 51n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 16384n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2 << BigInt(20 & 63)));
                  }
                  case 2: {
                    return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 51n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 24576n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2 << BigInt(20 & 63)));
                  }
                  case 3: {
                    return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 51n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 28672n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2 << BigInt(20 & 63)));
                  }
                  default: {
                    break _L;
                  }
                }
              }
              case 1: {
                switch (funct2b) {
                  case 0: {
                    return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 59n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 0n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2 << BigInt(20 & 63))) | 1073741824n);
                  }
                  case 1: {
                    return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 59n | BigInt.asUintN(64, rd$5 << BigInt(7 & 63))) | 0n) | BigInt.asUintN(64, rd$5 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2 << BigInt(20 & 63)));
                  }
                  default: {
                    break _L;
                  }
                }
              }
              default: {
                break _L;
              }
            }
          }
          return undefined;
        }
        default: {
          return undefined;
        }
      }
    }
    case 5: {
      const b5$7 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 1n);
      const b3_1 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(3 & 63)) & 7n);
      const b7 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(6 & 63)) & 1n);
      const b6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 1n);
      const b10 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(8 & 63)) & 1n);
      const b9_8 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(9 & 63)) & 3n);
      const b4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(11 & 63)) & 1n);
      const b11 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const offset = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b3_1 << BigInt(1 & 63)) | BigInt.asUintN(64, b4 << BigInt(4 & 63))) | BigInt.asUintN(64, b5$7 << BigInt(5 & 63))) | BigInt.asUintN(64, b6 << BigInt(6 & 63))) | BigInt.asUintN(64, b7 << BigInt(7 & 63))) | BigInt.asUintN(64, b9_8 << BigInt(8 & 63))) | BigInt.asUintN(64, b10 << BigInt(10 & 63))) | BigInt.asUintN(64, b11 << BigInt(11 & 63)));
      const offset$2 = _M0FP36mizchi5wacon4rv649sign__ext(offset, 11);
      const b20 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$2) >> BigInt(20 & 63)) & 1n);
      const b10_1 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$2) >> BigInt(1 & 63)) & 1023n);
      const b11j = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$2) >> BigInt(11 & 63)) & 1n);
      const b19_12 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$2) >> BigInt(12 & 63)) & 255n);
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 111n | BigInt.asUintN(64, b19_12 << BigInt(12 & 63))) | BigInt.asUintN(64, b11j << BigInt(20 & 63))) | BigInt.asUintN(64, b10_1 << BigInt(21 & 63))) | BigInt.asUintN(64, b20 << BigInt(31 & 63)));
    }
    case 6: {
      const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63));
      const rs1 = BigInt.asUintN(64, BigInt.asUintN(64, _p$3 & 7n) + 8n);
      const b5$8 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 1n);
      const b2_1 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(3 & 63)) & 3n);
      const b7_6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 3n);
      const b4_3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(10 & 63)) & 3n);
      const b8 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const offset$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b2_1 << BigInt(1 & 63)) | BigInt.asUintN(64, b4_3 << BigInt(3 & 63))) | BigInt.asUintN(64, b5$8 << BigInt(5 & 63))) | BigInt.asUintN(64, b7_6 << BigInt(6 & 63))) | BigInt.asUintN(64, b8 << BigInt(8 & 63)));
      const offset$4 = _M0FP36mizchi5wacon4rv649sign__ext(offset$3, 8);
      const b12 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$4) >> BigInt(12 & 63)) & 1n);
      const b10_5 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$4) >> BigInt(5 & 63)) & 63n);
      const b4_1 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$4) >> BigInt(1 & 63)) & 15n);
      const b11b = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$4) >> BigInt(11 & 63)) & 1n);
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 99n | BigInt.asUintN(64, b11b << BigInt(7 & 63))) | BigInt.asUintN(64, b4_1 << BigInt(8 & 63))) | 0n) | BigInt.asUintN(64, rs1 << BigInt(15 & 63))) | 0n) | BigInt.asUintN(64, b10_5 << BigInt(25 & 63))) | BigInt.asUintN(64, b12 << BigInt(31 & 63)));
    }
    case 7: {
      const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63));
      const rs1$2 = BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 7n) + 8n);
      const b5$9 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 1n);
      const b2_1$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(3 & 63)) & 3n);
      const b7_6$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 3n);
      const b4_3$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(10 & 63)) & 3n);
      const b8$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const offset$5 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b2_1$2 << BigInt(1 & 63)) | BigInt.asUintN(64, b4_3$2 << BigInt(3 & 63))) | BigInt.asUintN(64, b5$9 << BigInt(5 & 63))) | BigInt.asUintN(64, b7_6$2 << BigInt(6 & 63))) | BigInt.asUintN(64, b8$2 << BigInt(8 & 63)));
      const offset$6 = _M0FP36mizchi5wacon4rv649sign__ext(offset$5, 8);
      const b12$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$6) >> BigInt(12 & 63)) & 1n);
      const b10_5$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$6) >> BigInt(5 & 63)) & 63n);
      const b4_1$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$6) >> BigInt(1 & 63)) & 15n);
      const b11b$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, offset$6) >> BigInt(11 & 63)) & 1n);
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 99n | BigInt.asUintN(64, b11b$2 << BigInt(7 & 63))) | BigInt.asUintN(64, b4_1$2 << BigInt(8 & 63))) | 4096n) | BigInt.asUintN(64, rs1$2 << BigInt(15 & 63))) | 0n) | BigInt.asUintN(64, b10_5$2 << BigInt(25 & 63))) | BigInt.asUintN(64, b12$2 << BigInt(31 & 63)));
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP36mizchi5wacon4rv6410expand__q2(inst, funct3) {
  switch (funct3) {
    case 0: {
      const rd = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
      const b5 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const b4_0 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
      const shamt = BigInt.asUintN(64, b4_0 | BigInt.asUintN(64, b5 << BigInt(5 & 63)));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 19n | BigInt.asUintN(64, rd << BigInt(7 & 63))) | 4096n) | BigInt.asUintN(64, rd << BigInt(15 & 63))) | BigInt.asUintN(64, shamt << BigInt(20 & 63)));
    }
    case 2: {
      const rd$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
      const b5$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const b4_2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(4 & 63)) & 7n);
      const b7_6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 3n);
      const offset = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b4_2 << BigInt(2 & 63)) | BigInt.asUintN(64, b5$2 << BigInt(5 & 63))) | BigInt.asUintN(64, b7_6 << BigInt(6 & 63)));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 3n | BigInt.asUintN(64, rd$2 << BigInt(7 & 63))) | 8192n) | 65536n) | BigInt.asUintN(64, offset << BigInt(20 & 63)));
    }
    case 3: {
      const rd$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
      const b5$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const b4_3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(5 & 63)) & 3n);
      const b8_6 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 7n);
      const offset$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b4_3 << BigInt(3 & 63)) | BigInt.asUintN(64, b5$3 << BigInt(5 & 63))) | BigInt.asUintN(64, b8_6 << BigInt(6 & 63)));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 3n | BigInt.asUintN(64, rd$3 << BigInt(7 & 63))) | 12288n) | 65536n) | BigInt.asUintN(64, offset$2 << BigInt(20 & 63)));
    }
    case 4: {
      const b12 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 1n);
      const rd$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
      const rs2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
      return BigInt.asUintN(64, b12) === BigInt.asUintN(64, 0n) ? (BigInt.asUintN(64, rs2) === BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, 103n | BigInt.asUintN(64, rd$4 << BigInt(15 & 63))) : BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 51n | BigInt.asUintN(64, rd$4 << BigInt(7 & 63))) | 0n) | 0n) | BigInt.asUintN(64, rs2 << BigInt(20 & 63)))) : BigInt.asUintN(64, rs2) === BigInt.asUintN(64, 0n) ? (BigInt.asUintN(64, rd$4) === BigInt.asUintN(64, 0n) ? _M0FP36mizchi5wacon4rv6410expand__q2N6constrS1118 : BigInt.asUintN(64, 231n | BigInt.asUintN(64, rd$4 << BigInt(15 & 63)))) : BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 51n | BigInt.asUintN(64, rd$4 << BigInt(7 & 63))) | 0n) | BigInt.asUintN(64, rd$4 << BigInt(15 & 63))) | BigInt.asUintN(64, rs2 << BigInt(20 & 63)));
    }
    case 6: {
      const rs2$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
      const b5_2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(9 & 63)) & 15n);
      const b7_6$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 3n);
      const offset$3 = BigInt.asUintN(64, BigInt.asUintN(64, b5_2 << BigInt(2 & 63)) | BigInt.asUintN(64, b7_6$2 << BigInt(6 & 63)));
      const imm4_0 = BigInt.asUintN(64, offset$3 & 31n);
      const imm11_5 = BigInt.asUintN(64, BigInt.asUintN(64, offset$3) >> BigInt(5 & 63));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 35n | BigInt.asUintN(64, imm4_0 << BigInt(7 & 63))) | 8192n) | 65536n) | BigInt.asUintN(64, rs2$2 << BigInt(20 & 63))) | BigInt.asUintN(64, imm11_5 << BigInt(25 & 63)));
    }
    case 7: {
      const rs2$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(2 & 63)) & 31n);
      const b5_3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(10 & 63)) & 7n);
      const b8_6$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 7n);
      const offset$4 = BigInt.asUintN(64, BigInt.asUintN(64, b5_3 << BigInt(3 & 63)) | BigInt.asUintN(64, b8_6$2 << BigInt(6 & 63)));
      const imm4_0$2 = BigInt.asUintN(64, offset$4 & 31n);
      const imm11_5$2 = BigInt.asUintN(64, BigInt.asUintN(64, offset$4) >> BigInt(5 & 63));
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, 35n | BigInt.asUintN(64, imm4_0$2 << BigInt(7 & 63))) | 12288n) | 65536n) | BigInt.asUintN(64, rs2$3 << BigInt(20 & 63))) | BigInt.asUintN(64, imm11_5$2 << BigInt(25 & 63)));
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP36mizchi5wacon4rv6418expand__compressed(inst) {
  const quadrant = Number(BigInt.asIntN(32, BigInt.asUintN(64, inst & 3n))) | 0;
  const funct3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(13 & 63)) & 7n))) | 0;
  switch (quadrant) {
    case 0: {
      return _M0FP36mizchi5wacon4rv6410expand__q0(inst, funct3);
    }
    case 1: {
      return _M0FP36mizchi5wacon4rv6410expand__q1(inst, funct3);
    }
    case 2: {
      return _M0FP36mizchi5wacon4rv6410expand__q2(inst, funct3);
    }
    default: {
      return undefined;
    }
  }
}
function _M0MP36mizchi5wacon4rv643Cpu8load__u8(self, addr) {
  const a = Number(BigInt.asIntN(32, addr)) | 0;
  if (a < 0 || a >= self.memory.length) {
    return 0n;
  } else {
    const _tmp = self.memory;
    return BigInt.asUintN(64, BigInt.asUintN(64, BigInt(a >>> 0 < _tmp.length ? _tmp[a] : $oob())) & 255n);
  }
}
function _M0MP36mizchi5wacon4rv643Cpu9load__u16(self, addr) {
  const a = Number(BigInt.asIntN(32, addr)) | 0;
  const _tmp = self.memory;
  const _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(a >>> 0 < _tmp.length ? _tmp[a] : $oob())) & 255n);
  const _tmp$3 = self.memory;
  const _tmp$4 = a + 1 | 0;
  return BigInt.asUintN(64, _tmp$2 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob())) & 255n) << BigInt(8 & 63)));
}
function _M0FP36mizchi5wacon4rv646imm__b(inst) {
  const b11 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 1n);
  const b4_1 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(8 & 63)) & 15n);
  const b10_5 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63)) & 63n);
  const b12 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(31 & 63)) & 1n);
  return _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b4_1 << BigInt(1 & 63)) | BigInt.asUintN(64, b10_5 << BigInt(5 & 63))) | BigInt.asUintN(64, b11 << BigInt(11 & 63))) | BigInt.asUintN(64, b12 << BigInt(12 & 63))), 12);
}
function _M0FP36mizchi5wacon4rv646imm__i(inst) {
  return _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)), 11);
}
function _M0FP36mizchi5wacon4rv646imm__j(inst) {
  const b19_12 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 255n);
  const b11 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 1n);
  const b10_1 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(21 & 63)) & 1023n);
  const b20 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(31 & 63)) & 1n);
  return _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, b10_1 << BigInt(1 & 63)) | BigInt.asUintN(64, b11 << BigInt(11 & 63))) | BigInt.asUintN(64, b19_12 << BigInt(12 & 63))) | BigInt.asUintN(64, b20 << BigInt(20 & 63))), 20);
}
function _M0FP36mizchi5wacon4rv646imm__s(inst) {
  const lo = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n);
  const hi = BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63));
  return _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, lo | BigInt.asUintN(64, hi << BigInt(5 & 63))), 11);
}
function _M0FP36mizchi5wacon4rv646imm__u(inst) {
  return _M0FP36mizchi5wacon4rv649sign__ext(BigInt.asUintN(64, inst & 4294963200n), 31);
}
function _M0FP36mizchi5wacon4rv6412set__reg__js(rd, expr) {
  return rd === 0 ? "" : `r[${_M0MPC13int3Int18to__string_2einner(rd, 10)}]=${expr};`;
}
function _M0FP36mizchi5wacon4rv6413compile__inst(inst, inst_size, pc) {
  const op = Number(BigInt.asIntN(32, BigInt.asUintN(64, inst & 127n))) | 0;
  const rd = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
  const rs1 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
  const rs2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 31n))) | 0;
  const f3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
  const f7 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63)))) | 0;
  const next_pc = BigInt.asUintN(64, pc + inst_size);
  _L: {
    switch (op) {
      case 55: {
        const imm = _M0FP36mizchi5wacon4rv646imm__u(inst);
        return { _0: _M0FP36mizchi5wacon4rv6412set__reg__js(rd, `${_M0MPC15int645Int6418to__string_2einner(imm, 10)}n`), _1: false };
      }
      case 23: {
        const imm$2 = _M0FP36mizchi5wacon4rv646imm__u(inst);
        const val = BigInt.asUintN(64, pc + imm$2);
        return { _0: _M0FP36mizchi5wacon4rv6412set__reg__js(rd, `${_M0MPC15int645Int6418to__string_2einner(val, 10)}n`), _1: false };
      }
      case 111: {
        const target = BigInt.asUintN(64, pc + _M0FP36mizchi5wacon4rv646imm__j(inst));
        return { _0: `${_M0FP36mizchi5wacon4rv6412set__reg__js(rd, `${_M0MPC15int645Int6418to__string_2einner(next_pc, 10)}n`)}return ${_M0MPC15int645Int6418to__string_2einner(target, 10)}n;`, _1: true };
      }
      case 103: {
        const imm$3 = _M0FP36mizchi5wacon4rv646imm__i(inst);
        return { _0: `${_M0FP36mizchi5wacon4rv6412set__reg__js(rd, `${_M0MPC15int645Int6418to__string_2einner(next_pc, 10)}n`)}return (r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]+${_M0MPC15int645Int6418to__string_2einner(imm$3, 10)}n)&-2n;`, _1: true };
      }
      case 99: {
        const target$2 = BigInt.asUintN(64, pc + _M0FP36mizchi5wacon4rv646imm__b(inst));
        let cmp;
        switch (f3) {
          case 0: {
            cmp = "===";
            break;
          }
          case 1: {
            cmp = "!==";
            break;
          }
          case 4: {
            cmp = "<";
            break;
          }
          case 5: {
            cmp = ">=";
            break;
          }
          default: {
            cmp = "===";
          }
        }
        let code;
        if (f3 === 6 || f3 === 7) {
          const ucmp = f3 === 6 ? "<" : ">=";
          code = `if(BigInt.asUintN(64,r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}])${ucmp}BigInt.asUintN(64,r[${_M0MPC13int3Int18to__string_2einner(rs2, 10)}]))return ${_M0MPC15int645Int6418to__string_2einner(target$2, 10)}n;`;
        } else {
          code = `if(r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]${cmp}r[${_M0MPC13int3Int18to__string_2einner(rs2, 10)}])return ${_M0MPC15int645Int6418to__string_2einner(target$2, 10)}n;`;
        }
        return { _0: code, _1: true };
      }
      case 3: {
        const imm$4 = _M0FP36mizchi5wacon4rv646imm__i(inst);
        const addr_expr = `Number(r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]+${_M0MPC15int645Int6418to__string_2einner(imm$4, 10)}n)`;
        let load_expr;
        switch (f3) {
          case 0: {
            load_expr = `BigInt(dv.getInt8(${addr_expr}))`;
            break;
          }
          case 1: {
            load_expr = `BigInt(dv.getInt16(${addr_expr},true))`;
            break;
          }
          case 2: {
            load_expr = `BigInt(dv.getInt32(${addr_expr},true))`;
            break;
          }
          case 3: {
            load_expr = `dv.getBigInt64(${addr_expr},true)`;
            break;
          }
          case 4: {
            load_expr = `BigInt(dv.getUint8(${addr_expr}))`;
            break;
          }
          case 5: {
            load_expr = `BigInt(dv.getUint16(${addr_expr},true))`;
            break;
          }
          case 6: {
            load_expr = `BigInt(dv.getUint32(${addr_expr},true))`;
            break;
          }
          default: {
            load_expr = "0n";
          }
        }
        return { _0: _M0FP36mizchi5wacon4rv6412set__reg__js(rd, load_expr), _1: false };
      }
      case 35: {
        const imm$5 = _M0FP36mizchi5wacon4rv646imm__s(inst);
        const addr_expr$2 = `Number(r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]+${_M0MPC15int645Int6418to__string_2einner(imm$5, 10)}n)`;
        let code$2;
        switch (f3) {
          case 0: {
            code$2 = `dv.setUint8(${addr_expr$2},Number(r[${_M0MPC13int3Int18to__string_2einner(rs2, 10)}]&0xFFn));`;
            break;
          }
          case 1: {
            code$2 = `dv.setUint16(${addr_expr$2},Number(r[${_M0MPC13int3Int18to__string_2einner(rs2, 10)}]&0xFFFFn),true);`;
            break;
          }
          case 2: {
            code$2 = `dv.setUint32(${addr_expr$2},Number(r[${_M0MPC13int3Int18to__string_2einner(rs2, 10)}]&0xFFFFFFFFn),true);`;
            break;
          }
          case 3: {
            code$2 = `dv.setBigInt64(${addr_expr$2},r[${_M0MPC13int3Int18to__string_2einner(rs2, 10)}],true);`;
            break;
          }
          default: {
            code$2 = "";
          }
        }
        return { _0: code$2, _1: false };
      }
      case 19: {
        if (f3 === 0) {
          const imm$6 = _M0FP36mizchi5wacon4rv646imm__i(inst);
          return { _0: _M0FP36mizchi5wacon4rv6412set__reg__js(rd, `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]+${_M0MPC15int645Int6418to__string_2einner(imm$6, 10)}n`), _1: false };
        } else {
          const imm$6 = _M0FP36mizchi5wacon4rv646imm__i(inst);
          const shamt = Number(BigInt.asIntN(32, BigInt.asUintN(64, imm$6 & 63n))) | 0;
          let expr;
          switch (f3) {
            case 1: {
              expr = `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]<<${_M0MPC13int3Int18to__string_2einner(shamt, 10)}n`;
              break;
            }
            case 4: {
              expr = `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]^${_M0MPC15int645Int6418to__string_2einner(imm$6, 10)}n`;
              break;
            }
            case 5: {
              expr = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(26 & 63)) & 32n)) !== BigInt.asUintN(64, 0n) ? `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]>>${_M0MPC13int3Int18to__string_2einner(shamt, 10)}n` : `BigInt.asIntN(64,BigInt.asUintN(64,r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}])>>${_M0MPC13int3Int18to__string_2einner(shamt, 10)}n)`;
              break;
            }
            case 6: {
              expr = `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]|${_M0MPC15int645Int6418to__string_2einner(imm$6, 10)}n`;
              break;
            }
            case 7: {
              expr = `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]&${_M0MPC15int645Int6418to__string_2einner(imm$6, 10)}n`;
              break;
            }
            case 2: {
              expr = `(r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]<${_M0MPC15int645Int6418to__string_2einner(imm$6, 10)}n?1n:0n)`;
              break;
            }
            default: {
              expr = `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]+${_M0MPC15int645Int6418to__string_2einner(imm$6, 10)}n`;
            }
          }
          return { _0: _M0FP36mizchi5wacon4rv6412set__reg__js(rd, expr), _1: false };
        }
      }
      case 51: {
        if (f7 !== 1 && f3 === 0) {
          const expr = f7 === 32 ? `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]-r[${_M0MPC13int3Int18to__string_2einner(rs2, 10)}]` : `r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]+r[${_M0MPC13int3Int18to__string_2einner(rs2, 10)}]`;
          return { _0: _M0FP36mizchi5wacon4rv6412set__reg__js(rd, expr), _1: false };
        } else {
          break _L;
        }
      }
      case 115: {
        if (f3 === 0) {
          return _M0FP36mizchi5wacon4rv6413compile__instN5tupleS1179;
        } else {
          break _L;
        }
      }
      case 27: {
        if (f3 === 0) {
          const imm$6 = _M0FP36mizchi5wacon4rv646imm__i(inst);
          return { _0: _M0FP36mizchi5wacon4rv6412set__reg__js(rd, `BigInt.asIntN(32,r[${_M0MPC13int3Int18to__string_2einner(rs1, 10)}]+${_M0MPC15int645Int6418to__string_2einner(imm$6, 10)}n)`), _1: false };
        } else {
          break _L;
        }
      }
      default: {
        break _L;
      }
    }
  }
  return _M0FP36mizchi5wacon4rv6413compile__instN5tupleS1178;
}
function _M0FP36mizchi5wacon4rv6414compile__block(cpu, start_pc) {
  let code = "";
  let pc = start_pc;
  let count = 0;
  while (true) {
    if (count > 64) {
      code = `${code}return ${_M0MPC15int645Int6418to__string_2einner(pc, 10)}n;`;
      break;
    }
    const raw = _M0MP36mizchi5wacon4rv643Cpu9load__u32(cpu, pc);
    if (BigInt.asUintN(64, raw) === BigInt.asUintN(64, 0n)) {
      code = `${code}return -3n;`;
      break;
    }
    let inst_size;
    let inst;
    _L: {
      if (BigInt.asUintN(64, BigInt.asUintN(64, raw & 3n)) !== BigInt.asUintN(64, 3n)) {
        const _bind = _M0FP36mizchi5wacon4rv6418expand__compressed(BigInt.asUintN(64, raw & 65535n));
        if (_bind === undefined) {
          code = `${code}return -2n;`;
          break;
        } else {
          const _Some = _bind;
          const _expanded = _Some;
          inst_size = 2n;
          inst = _expanded;
          break _L;
        }
      } else {
        inst_size = 4n;
        inst = raw;
        break _L;
      }
    }
    const _bind = _M0FP36mizchi5wacon4rv6413compile__inst(inst, inst_size, pc);
    const _inst_code = _bind._0;
    const _is_term = _bind._1;
    code = `${code}${_inst_code}`;
    pc = BigInt.asUintN(64, pc + inst_size);
    count = count + 1 | 0;
    if (_is_term) {
      const op = Number(BigInt.asIntN(32, BigInt.asUintN(64, inst & 127n))) | 0;
      if (op === 99) {
        code = `${code}return ${_M0MPC15int645Int6418to__string_2einner(pc, 10)}n;`;
      }
      break;
    }
    continue;
  }
  return { _0: code, _1: pc };
}
function _M0FP36mizchi5wacon4rv649exec__fop(cpu, funct7, funct3, rd, rs1, rs2) {
  switch (funct7) {
    case 1: {
      const _tmp = cpu.fpu.regs;
      const _p = rs1 >>> 0 < _tmp.length ? _tmp[rs1] : $oob();
      const a = $i64_reinterpret_f64(_p);
      const _tmp$2 = cpu.fpu.regs;
      const _p$2 = rs2 >>> 0 < _tmp$2.length ? _tmp$2[rs2] : $oob();
      const b = $i64_reinterpret_f64(_p$2);
      const _tmp$3 = cpu.fpu.regs;
      const _p$3 = a + b;
      if (rd >>> 0 < _tmp$3.length) {
        _tmp$3[rd] = $f64_reinterpret_i64(_p$3);
      } else {
        $oob();
      }
      return;
    }
    case 5: {
      const _tmp$4 = cpu.fpu.regs;
      const _p$4 = rs1 >>> 0 < _tmp$4.length ? _tmp$4[rs1] : $oob();
      const a$2 = $i64_reinterpret_f64(_p$4);
      const _tmp$5 = cpu.fpu.regs;
      const _p$5 = rs2 >>> 0 < _tmp$5.length ? _tmp$5[rs2] : $oob();
      const b$2 = $i64_reinterpret_f64(_p$5);
      const _tmp$6 = cpu.fpu.regs;
      const _p$6 = a$2 - b$2;
      if (rd >>> 0 < _tmp$6.length) {
        _tmp$6[rd] = $f64_reinterpret_i64(_p$6);
      } else {
        $oob();
      }
      return;
    }
    case 9: {
      const _tmp$7 = cpu.fpu.regs;
      const _p$7 = rs1 >>> 0 < _tmp$7.length ? _tmp$7[rs1] : $oob();
      const a$3 = $i64_reinterpret_f64(_p$7);
      const _tmp$8 = cpu.fpu.regs;
      const _p$8 = rs2 >>> 0 < _tmp$8.length ? _tmp$8[rs2] : $oob();
      const b$3 = $i64_reinterpret_f64(_p$8);
      const _tmp$9 = cpu.fpu.regs;
      const _p$9 = a$3 * b$3;
      if (rd >>> 0 < _tmp$9.length) {
        _tmp$9[rd] = $f64_reinterpret_i64(_p$9);
      } else {
        $oob();
      }
      return;
    }
    case 13: {
      const _tmp$10 = cpu.fpu.regs;
      const _p$10 = rs1 >>> 0 < _tmp$10.length ? _tmp$10[rs1] : $oob();
      const a$4 = $i64_reinterpret_f64(_p$10);
      const _tmp$11 = cpu.fpu.regs;
      const _p$11 = rs2 >>> 0 < _tmp$11.length ? _tmp$11[rs2] : $oob();
      const b$4 = $i64_reinterpret_f64(_p$11);
      const _tmp$12 = cpu.fpu.regs;
      const _p$12 = a$4 / b$4;
      if (rd >>> 0 < _tmp$12.length) {
        _tmp$12[rd] = $f64_reinterpret_i64(_p$12);
      } else {
        $oob();
      }
      return;
    }
    case 45: {
      const _tmp$13 = cpu.fpu.regs;
      const _p$13 = rs1 >>> 0 < _tmp$13.length ? _tmp$13[rs1] : $oob();
      const a$5 = $i64_reinterpret_f64(_p$13);
      const _tmp$14 = cpu.fpu.regs;
      const _p$14 = Math.sqrt(a$5);
      if (rd >>> 0 < _tmp$14.length) {
        _tmp$14[rd] = $f64_reinterpret_i64(_p$14);
      } else {
        $oob();
      }
      return;
    }
    case 17: {
      const _tmp$15 = cpu.fpu.regs;
      const a$6 = rs1 >>> 0 < _tmp$15.length ? _tmp$15[rs1] : $oob();
      const _tmp$16 = cpu.fpu.regs;
      const b$5 = rs2 >>> 0 < _tmp$16.length ? _tmp$16[rs2] : $oob();
      switch (funct3) {
        case 0: {
          const _tmp$17 = cpu.fpu.regs;
          if (rd >>> 0 < _tmp$17.length) {
            _tmp$17[rd] = BigInt.asUintN(64, BigInt.asUintN(64, a$6 & _M0FP36mizchi5wacon4rv649exec__fopN9val__maskS1236) | BigInt.asUintN(64, b$5 & _M0FP36mizchi5wacon4rv649exec__fopN10sign__maskS1235));
          } else {
            $oob();
          }
          return;
        }
        case 1: {
          const _tmp$18 = cpu.fpu.regs;
          if (rd >>> 0 < _tmp$18.length) {
            _tmp$18[rd] = BigInt.asUintN(64, BigInt.asUintN(64, a$6 & _M0FP36mizchi5wacon4rv649exec__fopN9val__maskS1236) | BigInt.asUintN(64, BigInt.asUintN(64, b$5 & _M0FP36mizchi5wacon4rv649exec__fopN10sign__maskS1235) ^ _M0FP36mizchi5wacon4rv649exec__fopN10sign__maskS1235));
          } else {
            $oob();
          }
          return;
        }
        case 2: {
          const _tmp$19 = cpu.fpu.regs;
          if (rd >>> 0 < _tmp$19.length) {
            _tmp$19[rd] = BigInt.asUintN(64, a$6 ^ BigInt.asUintN(64, b$5 & _M0FP36mizchi5wacon4rv649exec__fopN10sign__maskS1235));
          } else {
            $oob();
          }
          return;
        }
        default: {
          return;
        }
      }
    }
    case 21: {
      const _tmp$20 = cpu.fpu.regs;
      const _p$15 = rs1 >>> 0 < _tmp$20.length ? _tmp$20[rs1] : $oob();
      const a$7 = $i64_reinterpret_f64(_p$15);
      const _tmp$21 = cpu.fpu.regs;
      const _p$16 = rs2 >>> 0 < _tmp$21.length ? _tmp$21[rs2] : $oob();
      const b$6 = $i64_reinterpret_f64(_p$16);
      switch (funct3) {
        case 0: {
          const _tmp$22 = cpu.fpu.regs;
          const _p$17 = a$7 < b$6 ? a$7 : b$6;
          if (rd >>> 0 < _tmp$22.length) {
            _tmp$22[rd] = $f64_reinterpret_i64(_p$17);
          } else {
            $oob();
          }
          return;
        }
        case 1: {
          const _tmp$23 = cpu.fpu.regs;
          const _p$18 = a$7 > b$6 ? a$7 : b$6;
          if (rd >>> 0 < _tmp$23.length) {
            _tmp$23[rd] = $f64_reinterpret_i64(_p$18);
          } else {
            $oob();
          }
          return;
        }
        default: {
          return;
        }
      }
    }
    case 32: {
      const _tmp$24 = cpu.fpu.regs;
      const _p$19 = rs1 >>> 0 < _tmp$24.length ? _tmp$24[rs1] : $oob();
      const d = $i64_reinterpret_f64(_p$19);
      const f = Math.fround(d);
      const bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt($i32_reinterpret_f32(f))) & 4294967295n);
      const _tmp$25 = cpu.fpu.regs;
      if (rd >>> 0 < _tmp$25.length) {
        _tmp$25[rd] = BigInt.asUintN(64, bits | 18446744069414584322n);
      } else {
        $oob();
      }
      return;
    }
    case 33: {
      const _tmp$26 = cpu.fpu.regs;
      const bits$2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, (rs1 >>> 0 < _tmp$26.length ? _tmp$26[rs1] : $oob()) & 4294967295n))) | 0;
      const f$2 = $f32_reinterpret_i32(bits$2);
      const _tmp$27 = cpu.fpu.regs;
      const _p$20 = f$2;
      if (rd >>> 0 < _tmp$27.length) {
        _tmp$27[rd] = $f64_reinterpret_i64(_p$20);
      } else {
        $oob();
      }
      return;
    }
    case 97: {
      const _tmp$28 = cpu.fpu.regs;
      const _p$21 = rs1 >>> 0 < _tmp$28.length ? _tmp$28[rs1] : $oob();
      const d$2 = $i64_reinterpret_f64(_p$21);
      switch (rs2) {
        case 0: {
          const v = BigInt.asUintN(64, BigInt(_M0MPC16double6Double7to__int(d$2)));
          const _p$22 = BigInt.asUintN(64, v & 4294967295n);
          const _p$23 = BigInt.asUintN(64, BigInt.asUintN(64, _p$22 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$22 | 18446744069414584320n) : BigInt.asUintN(64, _p$22 & 4294967295n);
          if (rd !== 0) {
            const _tmp$29 = cpu.regs;
            if (rd >>> 0 < _tmp$29.length) {
              _tmp$29[rd] = _p$23;
            } else {
              $oob();
            }
            return;
          } else {
            return;
          }
        }
        case 1: {
          const v$2 = BigInt.asUintN(64, $i64_trunc_f64(d$2) & 4294967295n);
          const _p$24 = BigInt.asUintN(64, BigInt.asUintN(64, v$2 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, v$2 | 18446744069414584320n) : BigInt.asUintN(64, v$2 & 4294967295n);
          if (rd !== 0) {
            const _tmp$29 = cpu.regs;
            if (rd >>> 0 < _tmp$29.length) {
              _tmp$29[rd] = _p$24;
            } else {
              $oob();
            }
            return;
          } else {
            return;
          }
        }
        case 2: {
          const _p$25 = $i64_trunc_f64(d$2);
          if (rd !== 0) {
            const _tmp$29 = cpu.regs;
            if (rd >>> 0 < _tmp$29.length) {
              _tmp$29[rd] = _p$25;
            } else {
              $oob();
            }
            return;
          } else {
            return;
          }
        }
        case 3: {
          const _p$26 = $i64_trunc_f64(d$2);
          if (rd !== 0) {
            const _tmp$29 = cpu.regs;
            if (rd >>> 0 < _tmp$29.length) {
              _tmp$29[rd] = _p$26;
            } else {
              $oob();
            }
            return;
          } else {
            return;
          }
        }
        default: {
          return;
        }
      }
    }
    case 105: {
      switch (rs2) {
        case 0: {
          const _tmp$29 = cpu.regs;
          const _p$27 = BigInt.asUintN(64, (rs1 >>> 0 < _tmp$29.length ? _tmp$29[rs1] : $oob()) & 4294967295n);
          const v$3 = BigInt.asUintN(64, BigInt.asUintN(64, _p$27 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$27 | 18446744069414584320n) : BigInt.asUintN(64, _p$27 & 4294967295n);
          const _tmp$30 = cpu.fpu.regs;
          const _p$28 = $f64_convert_i64(BigInt.asIntN(64, v$3));
          if (rd >>> 0 < _tmp$30.length) {
            _tmp$30[rd] = $f64_reinterpret_i64(_p$28);
          } else {
            $oob();
          }
          return;
        }
        case 1: {
          const _tmp$31 = cpu.regs;
          const v$4 = BigInt.asUintN(64, (rs1 >>> 0 < _tmp$31.length ? _tmp$31[rs1] : $oob()) & 4294967295n);
          const _tmp$32 = cpu.fpu.regs;
          const _p$29 = $f64_convert_i64_u(BigInt.asUintN(64, v$4));
          if (rd >>> 0 < _tmp$32.length) {
            _tmp$32[rd] = $f64_reinterpret_i64(_p$29);
          } else {
            $oob();
          }
          return;
        }
        case 2: {
          const _tmp$33 = cpu.fpu.regs;
          const _tmp$34 = cpu.regs;
          const _p$30 = $f64_convert_i64(BigInt.asIntN(64, rs1 >>> 0 < _tmp$34.length ? _tmp$34[rs1] : $oob()));
          if (rd >>> 0 < _tmp$33.length) {
            _tmp$33[rd] = $f64_reinterpret_i64(_p$30);
          } else {
            $oob();
          }
          return;
        }
        case 3: {
          const _tmp$35 = cpu.fpu.regs;
          const _tmp$36 = cpu.regs;
          const _p$31 = $f64_convert_i64_u(BigInt.asUintN(64, rs1 >>> 0 < _tmp$36.length ? _tmp$36[rs1] : $oob()));
          if (rd >>> 0 < _tmp$35.length) {
            _tmp$35[rd] = $f64_reinterpret_i64(_p$31);
          } else {
            $oob();
          }
          return;
        }
        default: {
          return;
        }
      }
    }
    case 81: {
      const _tmp$37 = cpu.fpu.regs;
      const _p$32 = rs1 >>> 0 < _tmp$37.length ? _tmp$37[rs1] : $oob();
      const a$8 = $i64_reinterpret_f64(_p$32);
      const _tmp$38 = cpu.fpu.regs;
      const _p$33 = rs2 >>> 0 < _tmp$38.length ? _tmp$38[rs2] : $oob();
      const b$7 = $i64_reinterpret_f64(_p$33);
      let result;
      switch (funct3) {
        case 2: {
          result = a$8 === b$7 ? 1n : 0n;
          break;
        }
        case 1: {
          result = a$8 < b$7 ? 1n : 0n;
          break;
        }
        case 0: {
          result = a$8 <= b$7 ? 1n : 0n;
          break;
        }
        default: {
          result = 0n;
        }
      }
      if (rd !== 0) {
        const _tmp$39 = cpu.regs;
        if (rd >>> 0 < _tmp$39.length) {
          _tmp$39[rd] = result;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 113: {
      if (funct3 === 0) {
        const _tmp$39 = cpu.fpu.regs;
        const _p$34 = rs1 >>> 0 < _tmp$39.length ? _tmp$39[rs1] : $oob();
        if (rd !== 0) {
          const _tmp$40 = cpu.regs;
          if (rd >>> 0 < _tmp$40.length) {
            _tmp$40[rd] = _p$34;
          } else {
            $oob();
          }
          return;
        } else {
          return;
        }
      } else {
        if (rd !== 0) {
          const _tmp$39 = cpu.regs;
          if (rd >>> 0 < _tmp$39.length) {
            _tmp$39[rd] = 16n;
          } else {
            $oob();
          }
          return;
        } else {
          return;
        }
      }
    }
    case 121: {
      if (funct3 === 0) {
        const _tmp$39 = cpu.fpu.regs;
        const _tmp$40 = cpu.regs;
        if (rd >>> 0 < _tmp$39.length) {
          _tmp$39[rd] = rs1 >>> 0 < _tmp$40.length ? _tmp$40[rs1] : $oob();
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 0: {
      const _tmp$39 = cpu.fpu.regs;
      const a$9 = $f32_reinterpret_i32(Number(BigInt.asIntN(32, BigInt.asUintN(64, (rs1 >>> 0 < _tmp$39.length ? _tmp$39[rs1] : $oob()) & 4294967295n))) | 0);
      const _tmp$40 = cpu.fpu.regs;
      const b$8 = $f32_reinterpret_i32(Number(BigInt.asIntN(32, BigInt.asUintN(64, (rs2 >>> 0 < _tmp$40.length ? _tmp$40[rs2] : $oob()) & 4294967295n))) | 0);
      const r = BigInt.asUintN(64, BigInt.asUintN(64, BigInt($i32_reinterpret_f32(Math.fround(a$9 + b$8)))) & 4294967295n);
      const _tmp$41 = cpu.fpu.regs;
      if (rd >>> 0 < _tmp$41.length) {
        _tmp$41[rd] = BigInt.asUintN(64, r | 18446744069414584322n);
      } else {
        $oob();
      }
      return;
    }
    case 8: {
      const _tmp$42 = cpu.fpu.regs;
      const a$10 = $f32_reinterpret_i32(Number(BigInt.asIntN(32, BigInt.asUintN(64, (rs1 >>> 0 < _tmp$42.length ? _tmp$42[rs1] : $oob()) & 4294967295n))) | 0);
      const _tmp$43 = cpu.fpu.regs;
      const b$9 = $f32_reinterpret_i32(Number(BigInt.asIntN(32, BigInt.asUintN(64, (rs2 >>> 0 < _tmp$43.length ? _tmp$43[rs2] : $oob()) & 4294967295n))) | 0);
      const r$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt($i32_reinterpret_f32(Math.fround(a$10 * b$9)))) & 4294967295n);
      const _tmp$44 = cpu.fpu.regs;
      if (rd >>> 0 < _tmp$44.length) {
        _tmp$44[rd] = BigInt.asUintN(64, r$2 | 18446744069414584322n);
      } else {
        $oob();
      }
      return;
    }
    case 104: {
      const _tmp$45 = cpu.regs;
      const _p$34 = BigInt.asUintN(64, (rs1 >>> 0 < _tmp$45.length ? _tmp$45[rs1] : $oob()) & 4294967295n);
      const v$5 = BigInt.asUintN(64, BigInt.asUintN(64, _p$34 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$34 | 18446744069414584320n) : BigInt.asUintN(64, _p$34 & 4294967295n);
      const f$3 = Math.fround(Number(BigInt.asIntN(32, v$5)) | 0);
      const r$3 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt($i32_reinterpret_f32(f$3))) & 4294967295n);
      const _tmp$46 = cpu.fpu.regs;
      if (rd >>> 0 < _tmp$46.length) {
        _tmp$46[rd] = BigInt.asUintN(64, r$3 | 18446744069414584322n);
      } else {
        $oob();
      }
      return;
    }
    case 112: {
      if (funct3 === 0) {
        const _tmp$47 = cpu.fpu.regs;
        const _p$35 = BigInt.asUintN(64, (rs1 >>> 0 < _tmp$47.length ? _tmp$47[rs1] : $oob()) & 4294967295n);
        const _p$36 = BigInt.asUintN(64, BigInt.asUintN(64, _p$35 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$35 | 18446744069414584320n) : BigInt.asUintN(64, _p$35 & 4294967295n);
        if (rd !== 0) {
          const _tmp$48 = cpu.regs;
          if (rd >>> 0 < _tmp$48.length) {
            _tmp$48[rd] = _p$36;
          } else {
            $oob();
          }
          return;
        } else {
          return;
        }
      } else {
        return;
      }
    }
    case 120: {
      if (funct3 === 0) {
        const _tmp$47 = cpu.regs;
        const v$6 = BigInt.asUintN(64, (rs1 >>> 0 < _tmp$47.length ? _tmp$47[rs1] : $oob()) & 4294967295n);
        const _tmp$48 = cpu.fpu.regs;
        if (rd >>> 0 < _tmp$48.length) {
          _tmp$48[rd] = BigInt.asUintN(64, v$6 | 18446744069414584322n);
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    default: {
      return;
    }
  }
}
function _M0MP36mizchi5wacon4rv643Cpu11exec__float(self, inst, inst_size) {
  const op = Number(BigInt.asIntN(32, BigInt.asUintN(64, inst & 127n))) | 0;
  const rd = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
  const rs1 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
  const rs2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 31n))) | 0;
  const funct7 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63)))) | 0;
  const funct3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
  switch (op) {
    case 7: {
      if (funct3 === 2) {
        const _tmp = self.regs;
        const addr = BigInt.asUintN(64, (rs1 >>> 0 < _tmp.length ? _tmp[rs1] : $oob()) + _M0FP36mizchi5wacon4rv646imm__i(inst));
        const val = BigInt.asUintN(64, _M0MP36mizchi5wacon4rv643Cpu9load__u32(self, addr) & 4294967295n);
        const _tmp$2 = self.fpu.regs;
        if (rd >>> 0 < _tmp$2.length) {
          _tmp$2[rd] = BigInt.asUintN(64, val | 18446744069414584322n);
        } else {
          $oob();
        }
        self.pc = BigInt.asUintN(64, self.pc + inst_size);
        return;
      } else {
        if (funct3 === 3) {
          const _tmp = self.regs;
          const addr = BigInt.asUintN(64, (rs1 >>> 0 < _tmp.length ? _tmp[rs1] : $oob()) + _M0FP36mizchi5wacon4rv646imm__i(inst));
          const _tmp$2 = self.fpu.regs;
          if (rd >>> 0 < _tmp$2.length) {
            _tmp$2[rd] = _M0MP36mizchi5wacon4rv643Cpu9load__u64(self, addr);
          } else {
            $oob();
          }
          self.pc = BigInt.asUintN(64, self.pc + inst_size);
          return;
        } else {
          return;
        }
      }
    }
    case 39: {
      if (funct3 === 2) {
        const _tmp = self.regs;
        const addr = BigInt.asUintN(64, (rs1 >>> 0 < _tmp.length ? _tmp[rs1] : $oob()) + _M0FP36mizchi5wacon4rv646imm__s(inst));
        const _tmp$2 = self.fpu.regs;
        _M0MP36mizchi5wacon4rv643Cpu10store__u32(self, addr, BigInt.asUintN(64, (rs2 >>> 0 < _tmp$2.length ? _tmp$2[rs2] : $oob()) & 4294967295n));
        self.pc = BigInt.asUintN(64, self.pc + inst_size);
        return;
      } else {
        if (funct3 === 3) {
          const _tmp = self.regs;
          const addr = BigInt.asUintN(64, (rs1 >>> 0 < _tmp.length ? _tmp[rs1] : $oob()) + _M0FP36mizchi5wacon4rv646imm__s(inst));
          const _tmp$2 = self.fpu.regs;
          _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, addr, rs2 >>> 0 < _tmp$2.length ? _tmp$2[rs2] : $oob());
          self.pc = BigInt.asUintN(64, self.pc + inst_size);
          return;
        } else {
          return;
        }
      }
    }
    case 67: {
      const rs3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(27 & 63)) & 31n))) | 0;
      const fmt = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63)) & 3n))) | 0;
      if (fmt === 1) {
        const _tmp = self.fpu.regs;
        const _p = rs1 >>> 0 < _tmp.length ? _tmp[rs1] : $oob();
        const a = $i64_reinterpret_f64(_p);
        const _tmp$2 = self.fpu.regs;
        const _p$2 = rs2 >>> 0 < _tmp$2.length ? _tmp$2[rs2] : $oob();
        const b = $i64_reinterpret_f64(_p$2);
        const _tmp$3 = self.fpu.regs;
        const _p$3 = rs3 >>> 0 < _tmp$3.length ? _tmp$3[rs3] : $oob();
        const c = $i64_reinterpret_f64(_p$3);
        const _tmp$4 = self.fpu.regs;
        const _p$4 = a * b + c;
        if (rd >>> 0 < _tmp$4.length) {
          _tmp$4[rd] = $f64_reinterpret_i64(_p$4);
        } else {
          $oob();
        }
      }
      self.pc = BigInt.asUintN(64, self.pc + inst_size);
      return;
    }
    case 71: {
      const rs3$2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(27 & 63)) & 31n))) | 0;
      const fmt$2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63)) & 3n))) | 0;
      if (fmt$2 === 1) {
        const _tmp = self.fpu.regs;
        const _p = rs1 >>> 0 < _tmp.length ? _tmp[rs1] : $oob();
        const a = $i64_reinterpret_f64(_p);
        const _tmp$2 = self.fpu.regs;
        const _p$2 = rs2 >>> 0 < _tmp$2.length ? _tmp$2[rs2] : $oob();
        const b = $i64_reinterpret_f64(_p$2);
        const _tmp$3 = self.fpu.regs;
        const _p$3 = rs3$2 >>> 0 < _tmp$3.length ? _tmp$3[rs3$2] : $oob();
        const c = $i64_reinterpret_f64(_p$3);
        const _tmp$4 = self.fpu.regs;
        const _p$4 = a * b - c;
        if (rd >>> 0 < _tmp$4.length) {
          _tmp$4[rd] = $f64_reinterpret_i64(_p$4);
        } else {
          $oob();
        }
      }
      self.pc = BigInt.asUintN(64, self.pc + inst_size);
      return;
    }
    case 75: {
      const rs3$3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(27 & 63)) & 31n))) | 0;
      const fmt$3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63)) & 3n))) | 0;
      if (fmt$3 === 1) {
        const _tmp = self.fpu.regs;
        const _p = rs1 >>> 0 < _tmp.length ? _tmp[rs1] : $oob();
        const a = $i64_reinterpret_f64(_p);
        const _tmp$2 = self.fpu.regs;
        const _p$2 = rs2 >>> 0 < _tmp$2.length ? _tmp$2[rs2] : $oob();
        const b = $i64_reinterpret_f64(_p$2);
        const _tmp$3 = self.fpu.regs;
        const _p$3 = rs3$3 >>> 0 < _tmp$3.length ? _tmp$3[rs3$3] : $oob();
        const c = $i64_reinterpret_f64(_p$3);
        const _tmp$4 = self.fpu.regs;
        const _p$4 = -(a * b) + c;
        if (rd >>> 0 < _tmp$4.length) {
          _tmp$4[rd] = $f64_reinterpret_i64(_p$4);
        } else {
          $oob();
        }
      }
      self.pc = BigInt.asUintN(64, self.pc + inst_size);
      return;
    }
    case 83: {
      _M0FP36mizchi5wacon4rv649exec__fop(self, funct7, funct3, rd, rs1, rs2);
      self.pc = BigInt.asUintN(64, self.pc + inst_size);
      return;
    }
    default: {
      self.pc = BigInt.asUintN(64, self.pc + inst_size);
      return;
    }
  }
}
function _M0MP36mizchi5wacon4rv643Cpu9read__csr(self, csr) {
  switch (csr) {
    case 1: {
      return BigInt.asUintN(64, BigInt(self.fpu.fflags));
    }
    case 2: {
      return BigInt.asUintN(64, BigInt(self.fpu.frm));
    }
    case 3: {
      return BigInt.asUintN(64, BigInt.asUintN(64, BigInt(self.fpu.fflags)) | BigInt.asUintN(64, BigInt.asUintN(64, BigInt(self.fpu.frm)) << BigInt(5 & 63)));
    }
    default: {
      return 0n;
    }
  }
}
function _M0MP36mizchi5wacon4rv643Cpu10write__csr(self, csr, val) {
  switch (csr) {
    case 1: {
      self.fpu.fflags = Number(BigInt.asIntN(32, BigInt.asUintN(64, val & 31n))) | 0;
      return;
    }
    case 2: {
      self.fpu.frm = Number(BigInt.asIntN(32, BigInt.asUintN(64, val & 7n))) | 0;
      return;
    }
    case 3: {
      self.fpu.fflags = Number(BigInt.asIntN(32, BigInt.asUintN(64, val & 31n))) | 0;
      self.fpu.frm = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, val) >> BigInt(5 & 63)) & 7n))) | 0;
      return;
    }
    default: {
      return;
    }
  }
}
function _M0MP36mizchi5wacon4rv643Cpu9exec__csr(self, inst, inst_size) {
  const funct3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
  const rd = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
  const csr = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 4095n))) | 0;
  const rs1_val = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n);
  switch (funct3) {
    case 1: {
      const old = _M0MP36mizchi5wacon4rv643Cpu9read__csr(self, csr);
      const _tmp = self.regs;
      const _tmp$2 = Number(BigInt.asIntN(32, rs1_val)) | 0;
      _M0MP36mizchi5wacon4rv643Cpu10write__csr(self, csr, _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob());
      if (rd !== 0) {
        const _tmp$3 = self.regs;
        if (rd >>> 0 < _tmp$3.length) {
          _tmp$3[rd] = old;
        } else {
          $oob();
        }
      }
      break;
    }
    case 2: {
      const old$2 = _M0MP36mizchi5wacon4rv643Cpu9read__csr(self, csr);
      if (BigInt.asUintN(64, rs1_val) !== BigInt.asUintN(64, 0n)) {
        const _tmp$3 = self.regs;
        const _tmp$4 = Number(BigInt.asIntN(32, rs1_val)) | 0;
        _M0MP36mizchi5wacon4rv643Cpu10write__csr(self, csr, BigInt.asUintN(64, old$2 | (_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob())));
      }
      if (rd !== 0) {
        const _tmp$3 = self.regs;
        if (rd >>> 0 < _tmp$3.length) {
          _tmp$3[rd] = old$2;
        } else {
          $oob();
        }
      }
      break;
    }
    case 3: {
      const old$3 = _M0MP36mizchi5wacon4rv643Cpu9read__csr(self, csr);
      if (BigInt.asUintN(64, rs1_val) !== BigInt.asUintN(64, 0n)) {
        const _tmp$3 = self.regs;
        const _tmp$4 = Number(BigInt.asIntN(32, rs1_val)) | 0;
        _M0MP36mizchi5wacon4rv643Cpu10write__csr(self, csr, BigInt.asUintN(64, old$3 & BigInt.asUintN(64, (_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob()) ^ 18446744073709551615n)));
      }
      if (rd !== 0) {
        const _tmp$3 = self.regs;
        if (rd >>> 0 < _tmp$3.length) {
          _tmp$3[rd] = old$3;
        } else {
          $oob();
        }
      }
      break;
    }
    case 5: {
      const old$4 = _M0MP36mizchi5wacon4rv643Cpu9read__csr(self, csr);
      _M0MP36mizchi5wacon4rv643Cpu10write__csr(self, csr, rs1_val);
      if (rd !== 0) {
        const _tmp$3 = self.regs;
        if (rd >>> 0 < _tmp$3.length) {
          _tmp$3[rd] = old$4;
        } else {
          $oob();
        }
      }
      break;
    }
    case 6: {
      const old$5 = _M0MP36mizchi5wacon4rv643Cpu9read__csr(self, csr);
      if (BigInt.asUintN(64, rs1_val) !== BigInt.asUintN(64, 0n)) {
        _M0MP36mizchi5wacon4rv643Cpu10write__csr(self, csr, BigInt.asUintN(64, old$5 | rs1_val));
      }
      if (rd !== 0) {
        const _tmp$3 = self.regs;
        if (rd >>> 0 < _tmp$3.length) {
          _tmp$3[rd] = old$5;
        } else {
          $oob();
        }
      }
      break;
    }
    case 7: {
      const old$6 = _M0MP36mizchi5wacon4rv643Cpu9read__csr(self, csr);
      if (BigInt.asUintN(64, rs1_val) !== BigInt.asUintN(64, 0n)) {
        _M0MP36mizchi5wacon4rv643Cpu10write__csr(self, csr, BigInt.asUintN(64, old$6 & BigInt.asUintN(64, rs1_val ^ 18446744073709551615n)));
      }
      if (rd !== 0) {
        const _tmp$3 = self.regs;
        if (rd >>> 0 < _tmp$3.length) {
          _tmp$3[rd] = old$6;
        } else {
          $oob();
        }
      }
      break;
    }
  }
  self.pc = BigInt.asUintN(64, self.pc + inst_size);
}
function _M0MP36mizchi5wacon4rv643Cpu12exec__alu__i(self, inst, inst_size) {
  const imm = _M0FP36mizchi5wacon4rv646imm__i(inst);
  const _p = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
  const _tmp = self.regs;
  const src = _p >>> 0 < _tmp.length ? _tmp[_p] : $oob();
  const shamt = Number(BigInt.asIntN(32, BigInt.asUintN(64, imm & 63n))) | 0;
  const _bind = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
  let result;
  switch (_bind) {
    case 0: {
      result = BigInt.asUintN(64, src + imm);
      break;
    }
    case 1: {
      result = BigInt.asUintN(64, src << BigInt(shamt & 63));
      break;
    }
    case 2: {
      result = BigInt.asIntN(64, src) < BigInt.asIntN(64, imm) ? 1n : 0n;
      break;
    }
    case 3: {
      result = BigInt.asUintN(64, src) < BigInt.asUintN(64, imm) ? 1n : 0n;
      break;
    }
    case 4: {
      result = BigInt.asUintN(64, src ^ imm);
      break;
    }
    case 5: {
      result = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(26 & 63)) & 32n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, BigInt.asIntN(64, src) >> BigInt(shamt & 63)) : BigInt.asUintN(64, BigInt.asUintN(64, src) >> BigInt(shamt & 63));
      break;
    }
    case 6: {
      result = BigInt.asUintN(64, src | imm);
      break;
    }
    case 7: {
      result = BigInt.asUintN(64, src & imm);
      break;
    }
    default: {
      result = 0n;
    }
  }
  const _p$2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
  if (_p$2 !== 0) {
    const _tmp$2 = self.regs;
    if (_p$2 >>> 0 < _tmp$2.length) {
      _tmp$2[_p$2] = result;
    } else {
      $oob();
    }
  }
  self.pc = BigInt.asUintN(64, self.pc + inst_size);
}
function _M0MP36mizchi5wacon4rv643Cpu13exec__alu__iw(self, inst, inst_size) {
  const imm = _M0FP36mizchi5wacon4rv646imm__i(inst);
  const _p = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
  const _tmp = self.regs;
  const src = _p >>> 0 < _tmp.length ? _tmp[_p] : $oob();
  const shamt = Number(BigInt.asIntN(32, BigInt.asUintN(64, imm & 31n))) | 0;
  const _bind = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
  let result;
  switch (_bind) {
    case 0: {
      const _p$2 = BigInt.asUintN(64, BigInt.asUintN(64, src + imm) & 4294967295n);
      result = BigInt.asUintN(64, BigInt.asUintN(64, _p$2 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$2 | 18446744069414584320n) : BigInt.asUintN(64, _p$2 & 4294967295n);
      break;
    }
    case 1: {
      const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, src << BigInt(shamt & 63)) & 4294967295n);
      result = BigInt.asUintN(64, BigInt.asUintN(64, _p$3 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$3 | 18446744069414584320n) : BigInt.asUintN(64, _p$3 & 4294967295n);
      break;
    }
    case 5: {
      const w = BigInt.asUintN(64, src & 4294967295n);
      if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(26 & 63)) & 32n)) !== BigInt.asUintN(64, 0n)) {
        const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asUintN(64, w & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, w | 18446744069414584320n) : BigInt.asUintN(64, w & 4294967295n)) >> BigInt(shamt & 63)) & 4294967295n);
        result = BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
      } else {
        const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, w) >> BigInt(shamt & 63)) & 4294967295n);
        result = BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
      }
      break;
    }
    default: {
      result = 0n;
    }
  }
  const _p$4 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
  if (_p$4 !== 0) {
    const _tmp$2 = self.regs;
    if (_p$4 >>> 0 < _tmp$2.length) {
      _tmp$2[_p$4] = result;
    } else {
      $oob();
    }
  }
  self.pc = BigInt.asUintN(64, self.pc + inst_size);
}
function _M0FP36mizchi5wacon4rv649exec__m64(f3, a, b) {
  switch (f3) {
    case 0: {
      return BigInt.asUintN(64, a * b);
    }
    case 1: {
      const result = BigInt.asUintN(64, a * b);
      return BigInt.asUintN(64, BigInt.asIntN(64, result) >> BigInt(63 & 63));
    }
    case 2: {
      return BigInt.asUintN(64, a * b);
    }
    case 3: {
      return BigInt.asUintN(64, a * b);
    }
    case 4: {
      if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
        return 18446744073709551615n;
      } else {
        if (b === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asIntN(64, a) / BigInt.asIntN(64, b));
      }
    }
    case 5: {
      if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
        return 18446744073709551615n;
      } else {
        if (b === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asUintN(64, a) / BigInt.asUintN(64, b));
      }
    }
    case 6: {
      if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
        return a;
      } else {
        if (b === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asIntN(64, a) % BigInt.asIntN(64, b));
      }
    }
    case 7: {
      if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
        return a;
      } else {
        if (b === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asUintN(64, a) % BigInt.asUintN(64, b));
      }
    }
    default: {
      return 0n;
    }
  }
}
function _M0MP36mizchi5wacon4rv643Cpu12exec__alu__r(self, inst, inst_size) {
  const _p = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
  const _tmp = self.regs;
  const a = _p >>> 0 < _tmp.length ? _tmp[_p] : $oob();
  const _p$2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 31n))) | 0;
  const _tmp$2 = self.regs;
  const b = _p$2 >>> 0 < _tmp$2.length ? _tmp$2[_p$2] : $oob();
  const f7 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63)))) | 0;
  let result;
  if (f7 === 1) {
    result = _M0FP36mizchi5wacon4rv649exec__m64(Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0, a, b);
  } else {
    const _bind = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
    switch (_bind) {
      case 0: {
        result = f7 === 32 ? BigInt.asUintN(64, a - b) : BigInt.asUintN(64, a + b);
        break;
      }
      case 1: {
        result = BigInt.asUintN(64, a << BigInt(Number(BigInt.asIntN(32, BigInt.asUintN(64, b & 63n))) & 63));
        break;
      }
      case 2: {
        result = BigInt.asIntN(64, a) < BigInt.asIntN(64, b) ? 1n : 0n;
        break;
      }
      case 3: {
        result = BigInt.asUintN(64, a) < BigInt.asUintN(64, b) ? 1n : 0n;
        break;
      }
      case 4: {
        result = BigInt.asUintN(64, a ^ b);
        break;
      }
      case 5: {
        if (f7 === 32) {
          result = BigInt.asUintN(64, BigInt.asIntN(64, a) >> BigInt(Number(BigInt.asIntN(32, BigInt.asUintN(64, b & 63n))) & 63));
        } else {
          const _p$3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, b & 63n))) | 0;
          result = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(_p$3 & 63));
        }
        break;
      }
      case 6: {
        result = BigInt.asUintN(64, a | b);
        break;
      }
      case 7: {
        result = BigInt.asUintN(64, a & b);
        break;
      }
      default: {
        result = 0n;
      }
    }
  }
  const _p$3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
  if (_p$3 !== 0) {
    const _tmp$3 = self.regs;
    if (_p$3 >>> 0 < _tmp$3.length) {
      _tmp$3[_p$3] = result;
    } else {
      $oob();
    }
  }
  self.pc = BigInt.asUintN(64, self.pc + inst_size);
}
function _M0FP36mizchi5wacon4rv6410exec__m32w(f3, a, b) {
  const _p = BigInt.asUintN(64, a & 4294967295n);
  const a32 = BigInt.asUintN(64, BigInt.asUintN(64, _p & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p | 18446744069414584320n) : BigInt.asUintN(64, _p & 4294967295n);
  const _p$2 = BigInt.asUintN(64, b & 4294967295n);
  const b32 = BigInt.asUintN(64, BigInt.asUintN(64, _p$2 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$2 | 18446744069414584320n) : BigInt.asUintN(64, _p$2 & 4294967295n);
  switch (f3) {
    case 0: {
      const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, a32 * b32) & 4294967295n);
      return BigInt.asUintN(64, BigInt.asUintN(64, _p$3 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$3 | 18446744069414584320n) : BigInt.asUintN(64, _p$3 & 4294967295n);
    }
    case 4: {
      if (BigInt.asUintN(64, b32) === BigInt.asUintN(64, 0n)) {
        return 18446744073709551615n;
      } else {
        if (b32 === 0n) {
          $panic();
        }
        const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, a32) / BigInt.asIntN(64, b32)) & 4294967295n);
        return BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
      }
    }
    case 5: {
      if (BigInt.asUintN(64, b32) === BigInt.asUintN(64, 0n)) {
        return 18446744073709551615n;
      } else {
        const _tmp = BigInt.asUintN(64, b & 4294967295n);
        if (_tmp === 0n) {
          $panic();
        }
        const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a & 4294967295n)) / BigInt.asUintN(64, _tmp)) & 4294967295n);
        return BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
      }
    }
    case 6: {
      if (BigInt.asUintN(64, b32) === BigInt.asUintN(64, 0n)) {
        const _p$4 = BigInt.asUintN(64, a & 4294967295n);
        return BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
      } else {
        if (b32 === 0n) {
          $panic();
        }
        const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, a32) % BigInt.asIntN(64, b32)) & 4294967295n);
        return BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
      }
    }
    case 7: {
      if (BigInt.asUintN(64, b32) === BigInt.asUintN(64, 0n)) {
        const _p$4 = BigInt.asUintN(64, a & 4294967295n);
        return BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
      } else {
        const _tmp = BigInt.asUintN(64, b & 4294967295n);
        if (_tmp === 0n) {
          $panic();
        }
        const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a & 4294967295n)) % BigInt.asUintN(64, _tmp)) & 4294967295n);
        return BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
      }
    }
    default: {
      return 0n;
    }
  }
}
function _M0MP36mizchi5wacon4rv643Cpu13exec__alu__rw(self, inst, inst_size) {
  const _p = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
  const _tmp = self.regs;
  const a = _p >>> 0 < _tmp.length ? _tmp[_p] : $oob();
  const _p$2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 31n))) | 0;
  const _tmp$2 = self.regs;
  const b = _p$2 >>> 0 < _tmp$2.length ? _tmp$2[_p$2] : $oob();
  const f7 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(25 & 63)))) | 0;
  let result;
  if (f7 === 1) {
    result = _M0FP36mizchi5wacon4rv6410exec__m32w(Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0, a, b);
  } else {
    const _bind = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
    switch (_bind) {
      case 0: {
        if (f7 === 32) {
          const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, a - b) & 4294967295n);
          result = BigInt.asUintN(64, BigInt.asUintN(64, _p$3 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$3 | 18446744069414584320n) : BigInt.asUintN(64, _p$3 & 4294967295n);
        } else {
          const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, a + b) & 4294967295n);
          result = BigInt.asUintN(64, BigInt.asUintN(64, _p$3 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$3 | 18446744069414584320n) : BigInt.asUintN(64, _p$3 & 4294967295n);
        }
        break;
      }
      case 1: {
        const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, a << BigInt(Number(BigInt.asIntN(32, BigInt.asUintN(64, b & 31n))) & 63)) & 4294967295n);
        result = BigInt.asUintN(64, BigInt.asUintN(64, _p$3 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$3 | 18446744069414584320n) : BigInt.asUintN(64, _p$3 & 4294967295n);
        break;
      }
      case 5: {
        const w = BigInt.asUintN(64, a & 4294967295n);
        if (f7 === 32) {
          const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asUintN(64, w & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, w | 18446744069414584320n) : BigInt.asUintN(64, w & 4294967295n)) >> BigInt(Number(BigInt.asIntN(32, BigInt.asUintN(64, b & 31n))) & 63)) & 4294967295n);
          result = BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n);
        } else {
          const _p$4 = Number(BigInt.asIntN(32, BigInt.asUintN(64, b & 31n))) | 0;
          const _p$5 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, w) >> BigInt(_p$4 & 63)) & 4294967295n);
          result = BigInt.asUintN(64, BigInt.asUintN(64, _p$5 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$5 | 18446744069414584320n) : BigInt.asUintN(64, _p$5 & 4294967295n);
        }
        break;
      }
      default: {
        result = 0n;
      }
    }
  }
  const _p$3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
  if (_p$3 !== 0) {
    const _tmp$3 = self.regs;
    if (_p$3 >>> 0 < _tmp$3.length) {
      _tmp$3[_p$3] = result;
    } else {
      $oob();
    }
  }
  self.pc = BigInt.asUintN(64, self.pc + inst_size);
}
function _M0FP36mizchi5wacon4rv6415exec__atomic__d(cpu, funct5, rd, addr, src) {
  const old = _M0MP36mizchi5wacon4rv643Cpu9load__u64(cpu, addr);
  switch (funct5) {
    case 2: {
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 3: {
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, addr, src);
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = 0n;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 1: {
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, addr, src);
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 0: {
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, addr, BigInt.asUintN(64, old + src));
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 4: {
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, addr, BigInt.asUintN(64, old ^ src));
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 12: {
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, addr, BigInt.asUintN(64, old & src));
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 8: {
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, addr, BigInt.asUintN(64, old | src));
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    default: {
      return;
    }
  }
}
function _M0FP36mizchi5wacon4rv6415exec__atomic__w(cpu, funct5, rd, addr, src) {
  const _p = _M0MP36mizchi5wacon4rv643Cpu9load__u32(cpu, addr);
  const old = BigInt.asUintN(64, BigInt.asUintN(64, _p & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p | 18446744069414584320n) : BigInt.asUintN(64, _p & 4294967295n);
  const _p$2 = BigInt.asUintN(64, src & 4294967295n);
  const src_w = BigInt.asUintN(64, BigInt.asUintN(64, _p$2 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$2 | 18446744069414584320n) : BigInt.asUintN(64, _p$2 & 4294967295n);
  switch (funct5) {
    case 2: {
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 3: {
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, src_w);
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = 0n;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 1: {
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, src_w);
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 0: {
      const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, old + src_w) & 4294967295n);
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, BigInt.asUintN(64, BigInt.asUintN(64, _p$3 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$3 | 18446744069414584320n) : BigInt.asUintN(64, _p$3 & 4294967295n));
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 4: {
      const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, old ^ src_w) & 4294967295n);
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, BigInt.asUintN(64, BigInt.asUintN(64, _p$4 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$4 | 18446744069414584320n) : BigInt.asUintN(64, _p$4 & 4294967295n));
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 12: {
      const _p$5 = BigInt.asUintN(64, BigInt.asUintN(64, old & src_w) & 4294967295n);
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, BigInt.asUintN(64, BigInt.asUintN(64, _p$5 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$5 | 18446744069414584320n) : BigInt.asUintN(64, _p$5 & 4294967295n));
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 8: {
      const _p$6 = BigInt.asUintN(64, BigInt.asUintN(64, old | src_w) & 4294967295n);
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, BigInt.asUintN(64, BigInt.asUintN(64, _p$6 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$6 | 18446744069414584320n) : BigInt.asUintN(64, _p$6 & 4294967295n));
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 16: {
      const result = BigInt.asIntN(64, old) < BigInt.asIntN(64, src_w) ? old : src_w;
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, result);
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 20: {
      const result$2 = BigInt.asIntN(64, old) > BigInt.asIntN(64, src_w) ? old : src_w;
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, result$2);
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 24: {
      const result$3 = BigInt.asUintN(64, old) < BigInt.asUintN(64, src_w) ? old : src_w;
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, result$3);
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    case 28: {
      const result$4 = BigInt.asUintN(64, old) > BigInt.asUintN(64, src_w) ? old : src_w;
      _M0MP36mizchi5wacon4rv643Cpu10store__u32(cpu, addr, result$4);
      if (rd !== 0) {
        const _tmp = cpu.regs;
        if (rd >>> 0 < _tmp.length) {
          _tmp[rd] = old;
        } else {
          $oob();
        }
        return;
      } else {
        return;
      }
    }
    default: {
      return;
    }
  }
}
function _M0MP36mizchi5wacon4rv643Cpu12exec__atomic(self, inst, inst_size) {
  const f3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
  const f5 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(27 & 63)) & 31n))) | 0;
  const rd_idx = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
  const rs1_idx = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
  const rs2_idx = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 31n))) | 0;
  const _tmp = self.regs;
  const addr = rs1_idx >>> 0 < _tmp.length ? _tmp[rs1_idx] : $oob();
  const _tmp$2 = self.regs;
  const src = rs2_idx >>> 0 < _tmp$2.length ? _tmp$2[rs2_idx] : $oob();
  if (f3 === 2) {
    _M0FP36mizchi5wacon4rv6415exec__atomic__w(self, f5, rd_idx, addr, src);
  } else {
    if (f3 === 3) {
      _M0FP36mizchi5wacon4rv6415exec__atomic__d(self, f5, rd_idx, addr, src);
    }
  }
  self.pc = BigInt.asUintN(64, self.pc + inst_size);
}
function _M0MP36mizchi5wacon4rv643Cpu8dispatch(self, op, inst, inst_size) {
  _L: {
    _L$2: {
      switch (op) {
        case 55: {
          const _p = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
          const _p$2 = _M0FP36mizchi5wacon4rv646imm__u(inst);
          if (_p !== 0) {
            const _tmp = self.regs;
            if (_p >>> 0 < _tmp.length) {
              _tmp[_p] = _p$2;
            } else {
              $oob();
            }
          }
          self.pc = BigInt.asUintN(64, self.pc + inst_size);
          break;
        }
        case 23: {
          const _p$3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
          const _p$4 = BigInt.asUintN(64, self.pc + _M0FP36mizchi5wacon4rv646imm__u(inst));
          if (_p$3 !== 0) {
            const _tmp = self.regs;
            if (_p$3 >>> 0 < _tmp.length) {
              _tmp[_p$3] = _p$4;
            } else {
              $oob();
            }
          }
          self.pc = BigInt.asUintN(64, self.pc + inst_size);
          break;
        }
        case 111: {
          const _p$5 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
          const _p$6 = BigInt.asUintN(64, self.pc + inst_size);
          if (_p$5 !== 0) {
            const _tmp = self.regs;
            if (_p$5 >>> 0 < _tmp.length) {
              _tmp[_p$5] = _p$6;
            } else {
              $oob();
            }
          }
          self.pc = BigInt.asUintN(64, self.pc + _M0FP36mizchi5wacon4rv646imm__j(inst));
          break;
        }
        case 103: {
          const _p$7 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
          const _tmp = self.regs;
          const target = BigInt.asUintN(64, BigInt.asUintN(64, (_p$7 >>> 0 < _tmp.length ? _tmp[_p$7] : $oob()) + _M0FP36mizchi5wacon4rv646imm__i(inst)) & 18446744073709551614n);
          const _p$8 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
          const _p$9 = BigInt.asUintN(64, self.pc + inst_size);
          if (_p$8 !== 0) {
            const _tmp$2 = self.regs;
            if (_p$8 >>> 0 < _tmp$2.length) {
              _tmp$2[_p$8] = _p$9;
            } else {
              $oob();
            }
          }
          self.pc = target;
          break;
        }
        case 99: {
          const _p$10 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
          const _tmp$2 = self.regs;
          const a = _p$10 >>> 0 < _tmp$2.length ? _tmp$2[_p$10] : $oob();
          const _p$11 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 31n))) | 0;
          const _tmp$3 = self.regs;
          const b = _p$11 >>> 0 < _tmp$3.length ? _tmp$3[_p$11] : $oob();
          const _bind = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
          let taken;
          switch (_bind) {
            case 0: {
              taken = BigInt.asUintN(64, a) === BigInt.asUintN(64, b);
              break;
            }
            case 1: {
              taken = BigInt.asUintN(64, a) !== BigInt.asUintN(64, b);
              break;
            }
            case 4: {
              taken = BigInt.asIntN(64, a) < BigInt.asIntN(64, b);
              break;
            }
            case 5: {
              taken = BigInt.asIntN(64, a) >= BigInt.asIntN(64, b);
              break;
            }
            case 6: {
              taken = BigInt.asUintN(64, a) < BigInt.asUintN(64, b);
              break;
            }
            case 7: {
              taken = BigInt.asUintN(64, a) >= BigInt.asUintN(64, b);
              break;
            }
            default: {
              taken = false;
            }
          }
          self.pc = BigInt.asUintN(64, self.pc + (taken ? _M0FP36mizchi5wacon4rv646imm__b(inst) : inst_size));
          break;
        }
        case 3: {
          const _p$12 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
          const _tmp$4 = self.regs;
          const addr = BigInt.asUintN(64, (_p$12 >>> 0 < _tmp$4.length ? _tmp$4[_p$12] : $oob()) + _M0FP36mizchi5wacon4rv646imm__i(inst));
          const _bind$2 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
          let val;
          switch (_bind$2) {
            case 0: {
              val = _M0FP36mizchi5wacon4rv649sign__ext(_M0MP36mizchi5wacon4rv643Cpu8load__u8(self, addr), 7);
              break;
            }
            case 1: {
              val = _M0FP36mizchi5wacon4rv649sign__ext(_M0MP36mizchi5wacon4rv643Cpu9load__u16(self, addr), 15);
              break;
            }
            case 2: {
              const _p$13 = _M0MP36mizchi5wacon4rv643Cpu9load__u32(self, addr);
              val = BigInt.asUintN(64, BigInt.asUintN(64, _p$13 & 2147483648n)) !== BigInt.asUintN(64, 0n) ? BigInt.asUintN(64, _p$13 | 18446744069414584320n) : BigInt.asUintN(64, _p$13 & 4294967295n);
              break;
            }
            case 3: {
              val = _M0MP36mizchi5wacon4rv643Cpu9load__u64(self, addr);
              break;
            }
            case 4: {
              val = _M0MP36mizchi5wacon4rv643Cpu8load__u8(self, addr);
              break;
            }
            case 5: {
              val = _M0MP36mizchi5wacon4rv643Cpu9load__u16(self, addr);
              break;
            }
            case 6: {
              val = BigInt.asUintN(64, _M0MP36mizchi5wacon4rv643Cpu9load__u32(self, addr) & 4294967295n);
              break;
            }
            default: {
              val = 0n;
            }
          }
          const _p$14 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(7 & 63)) & 31n))) | 0;
          if (_p$14 !== 0) {
            const _tmp$5 = self.regs;
            if (_p$14 >>> 0 < _tmp$5.length) {
              _tmp$5[_p$14] = val;
            } else {
              $oob();
            }
          }
          self.pc = BigInt.asUintN(64, self.pc + inst_size);
          break;
        }
        case 35: {
          const _p$15 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(15 & 63)) & 31n))) | 0;
          const _tmp$5 = self.regs;
          const addr$2 = BigInt.asUintN(64, (_p$15 >>> 0 < _tmp$5.length ? _tmp$5[_p$15] : $oob()) + _M0FP36mizchi5wacon4rv646imm__s(inst));
          const _p$16 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(20 & 63)) & 31n))) | 0;
          const _tmp$6 = self.regs;
          const val$2 = _p$16 >>> 0 < _tmp$6.length ? _tmp$6[_p$16] : $oob();
          const _bind$3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
          switch (_bind$3) {
            case 0: {
              _M0MP36mizchi5wacon4rv643Cpu9store__u8(self, addr$2, val$2);
              break;
            }
            case 1: {
              _M0MP36mizchi5wacon4rv643Cpu10store__u16(self, addr$2, val$2);
              break;
            }
            case 2: {
              _M0MP36mizchi5wacon4rv643Cpu10store__u32(self, addr$2, val$2);
              break;
            }
            case 3: {
              _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, addr$2, val$2);
              break;
            }
          }
          self.pc = BigInt.asUintN(64, self.pc + inst_size);
          break;
        }
        case 19: {
          _M0MP36mizchi5wacon4rv643Cpu12exec__alu__i(self, inst, inst_size);
          break;
        }
        case 51: {
          _M0MP36mizchi5wacon4rv643Cpu12exec__alu__r(self, inst, inst_size);
          break;
        }
        case 27: {
          _M0MP36mizchi5wacon4rv643Cpu13exec__alu__iw(self, inst, inst_size);
          break;
        }
        case 59: {
          _M0MP36mizchi5wacon4rv643Cpu13exec__alu__rw(self, inst, inst_size);
          break;
        }
        case 7: {
          break _L$2;
        }
        case 39: {
          break _L$2;
        }
        case 67: {
          break _L$2;
        }
        case 71: {
          break _L$2;
        }
        case 75: {
          break _L$2;
        }
        case 79: {
          break _L$2;
        }
        case 83: {
          break _L$2;
        }
        case 115: {
          const f3 = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, inst) >> BigInt(12 & 63)) & 7n))) | 0;
          if (f3 === 0) {
            _M0MP36mizchi5wacon4rv643Cpu13handle__ecall(self);
            self.pc = BigInt.asUintN(64, self.pc + inst_size);
          } else {
            _M0MP36mizchi5wacon4rv643Cpu9exec__csr(self, inst, inst_size);
          }
          break;
        }
        case 47: {
          _M0MP36mizchi5wacon4rv643Cpu12exec__atomic(self, inst, inst_size);
          break;
        }
        case 15: {
          self.pc = BigInt.asUintN(64, self.pc + inst_size);
          break;
        }
        default: {
          self.halted = true;
        }
      }
      break _L;
    }
    _M0MP36mizchi5wacon4rv643Cpu11exec__float(self, inst, inst_size);
  }
  const _tmp = self.regs;
  if (0 >>> 0 < _tmp.length) {
    _tmp[0] = 0n;
  } else {
    $oob();
  }
}
function _M0MP36mizchi5wacon4rv643Cpu10exec__inst(self, inst, inst_size) {
  const op = Number(BigInt.asIntN(32, BigInt.asUintN(64, inst & 127n))) | 0;
  _M0MP36mizchi5wacon4rv643Cpu8dispatch(self, op, inst, inst_size);
}
function _M0MP36mizchi5wacon4rv643Cpu20load__u32__unchecked(self, addr) {
  const a = Number(BigInt.asIntN(32, addr)) | 0;
  const _tmp = self.memory;
  const _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(a >>> 0 < _tmp.length ? _tmp[a] : $oob())) & 255n);
  const _tmp$3 = self.memory;
  const _tmp$4 = a + 1 | 0;
  const _tmp$5 = BigInt.asUintN(64, _tmp$2 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob())) & 255n) << BigInt(8 & 63)));
  const _tmp$6 = self.memory;
  const _tmp$7 = a + 2 | 0;
  const _tmp$8 = BigInt.asUintN(64, _tmp$5 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$7 >>> 0 < _tmp$6.length ? _tmp$6[_tmp$7] : $oob())) & 255n) << BigInt(16 & 63)));
  const _tmp$9 = self.memory;
  const _tmp$10 = a + 3 | 0;
  return BigInt.asUintN(64, _tmp$8 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$10 >>> 0 < _tmp$9.length ? _tmp$9[_tmp$10] : $oob())) & 255n) << BigInt(24 & 63)));
}
function _M0MP36mizchi5wacon4rv643Cpu10run__limit(self, max_steps) {
  let steps = 0;
  while (true) {
    if (steps < max_steps) {
      const end = (steps + 1024 | 0) < max_steps ? steps + 1024 | 0 : max_steps;
      while (true) {
        if (steps < end) {
          if (self.halted) {
            return steps;
          }
          const raw = _M0MP36mizchi5wacon4rv643Cpu20load__u32__unchecked(self, self.pc);
          if (BigInt.asUintN(64, raw) === BigInt.asUintN(64, 0n)) {
            self.halted = true;
            return steps;
          }
          let inst_size;
          let inst;
          _L: {
            if (BigInt.asUintN(64, BigInt.asUintN(64, raw & 3n)) !== BigInt.asUintN(64, 3n)) {
              const _bind = _M0FP36mizchi5wacon4rv6418expand__compressed(BigInt.asUintN(64, raw & 65535n));
              if (_bind === undefined) {
                self.halted = true;
                return steps;
              } else {
                const _Some = _bind;
                const _expanded = _Some;
                inst_size = 2n;
                inst = _expanded;
                break _L;
              }
            } else {
              inst_size = 4n;
              inst = raw;
              break _L;
            }
          }
          _M0MP36mizchi5wacon4rv643Cpu10exec__inst(self, inst, inst_size);
          steps = steps + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return steps;
}
function _M0FP36mizchi5wacon4rv646read16(data, off) {
  const _tmp = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(off >>> 0 < data.length ? data[off] : $oob())) & 255n);
  const _tmp$2 = off + 1 | 0;
  return BigInt.asUintN(64, _tmp | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$2 >>> 0 < data.length ? data[_tmp$2] : $oob())) & 255n) << BigInt(8 & 63)));
}
function _M0FP36mizchi5wacon4rv646read32(data, off) {
  const _tmp = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(off >>> 0 < data.length ? data[off] : $oob())) & 255n);
  const _tmp$2 = off + 1 | 0;
  const _tmp$3 = BigInt.asUintN(64, _tmp | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$2 >>> 0 < data.length ? data[_tmp$2] : $oob())) & 255n) << BigInt(8 & 63)));
  const _tmp$4 = off + 2 | 0;
  const _tmp$5 = BigInt.asUintN(64, _tmp$3 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$4 >>> 0 < data.length ? data[_tmp$4] : $oob())) & 255n) << BigInt(16 & 63)));
  const _tmp$6 = off + 3 | 0;
  return BigInt.asUintN(64, _tmp$5 | BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(_tmp$6 >>> 0 < data.length ? data[_tmp$6] : $oob())) & 255n) << BigInt(24 & 63)));
}
function _M0FP36mizchi5wacon4rv646read64(data, off) {
  return BigInt.asUintN(64, BigInt.asUintN(64, _M0FP36mizchi5wacon4rv646read32(data, off) & 4294967295n) | BigInt.asUintN(64, BigInt.asUintN(64, _M0FP36mizchi5wacon4rv646read32(data, off + 4 | 0) & 4294967295n) << BigInt(32 & 63)));
}
function _M0FP36mizchi5wacon4rv6410parse__elf(data) {
  if (data.length < 64) {
    return undefined;
  }
  if ((0 >>> 0 < data.length ? data[0] : $oob()) !== 127 || ((1 >>> 0 < data.length ? data[1] : $oob()) !== 69 || ((2 >>> 0 < data.length ? data[2] : $oob()) !== 76 || (3 >>> 0 < data.length ? data[3] : $oob()) !== 70))) {
    return undefined;
  }
  if ((4 >>> 0 < data.length ? data[4] : $oob()) !== 2) {
    return undefined;
  }
  if ((5 >>> 0 < data.length ? data[5] : $oob()) !== 1) {
    return undefined;
  }
  if (BigInt.asUintN(64, _M0FP36mizchi5wacon4rv646read16(data, 18)) !== BigInt.asUintN(64, 243n)) {
    return undefined;
  }
  const elf_type = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read16(data, 16))) | 0;
  const entry = _M0FP36mizchi5wacon4rv646read64(data, 24);
  const e_phoff = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read64(data, 32))) | 0;
  const e_phentsize = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read16(data, 54))) | 0;
  const e_phnum = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read16(data, 56))) | 0;
  const segments = new _M0TPB5ArrayGRP36mizchi5wacon4rv6410ElfSegmentE([], 0);
  let rela_offset = 0;
  let rela_size = 0;
  let rela_ent = 24;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < e_phnum) {
      const off = e_phoff + (Math.imul(i, e_phentsize) | 0) | 0;
      const p_type = _M0FP36mizchi5wacon4rv646read32(data, off);
      if (BigInt.asUintN(64, p_type) === BigInt.asUintN(64, 1n)) {
        const p_offset = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read64(data, off + 8 | 0))) | 0;
        const p_vaddr = _M0FP36mizchi5wacon4rv646read64(data, off + 16 | 0);
        const p_filesz = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read64(data, off + 32 | 0))) | 0;
        const p_memsz = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read64(data, off + 40 | 0))) | 0;
        _M0MPC15array5Array4pushGlE(segments, new _M0TP36mizchi5wacon4rv6410ElfSegment(p_vaddr, p_offset, p_filesz, p_memsz));
      } else {
        if (BigInt.asUintN(64, p_type) === BigInt.asUintN(64, 2n)) {
          const dyn_offset = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read64(data, off + 8 | 0))) | 0;
          const dyn_size = Number(BigInt.asIntN(32, _M0FP36mizchi5wacon4rv646read64(data, off + 32 | 0))) | 0;
          let pos = dyn_offset;
          while (true) {
            if (pos < (dyn_offset + dyn_size | 0) && (pos + 16 | 0) <= data.length) {
              const tag = _M0FP36mizchi5wacon4rv646read64(data, pos);
              const val = _M0FP36mizchi5wacon4rv646read64(data, pos + 8 | 0);
              switch (tag) {
                case 7n: {
                  rela_offset = Number(BigInt.asIntN(32, val)) | 0;
                  break;
                }
                case 8n: {
                  rela_size = Number(BigInt.asIntN(32, val)) | 0;
                  break;
                }
                case 9n: {
                  rela_ent = Number(BigInt.asIntN(32, val)) | 0;
                  break;
                }
              }
              if (BigInt.asUintN(64, tag) === BigInt.asUintN(64, 0n)) {
                break;
              }
              pos = pos + 16 | 0;
              continue;
            } else {
              break;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP36mizchi5wacon4rv647ElfInfo(entry, elf_type, segments, rela_offset, rela_size, rela_ent);
}
function _M0MP36mizchi5wacon4rv643Cpu9load__elf(self, data) {
  const _bind = _M0FP36mizchi5wacon4rv6410parse__elf(data);
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    const _elf = _Some;
    const base = _elf.elf_type === 3 ? _M0FP36mizchi5wacon4rv649pie__base : 0n;
    const _bind$2 = _elf.segments;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const seg = _bind$4[_];
        const dst = Number(BigInt.asIntN(32, BigInt.asUintN(64, base + seg.vaddr))) | 0;
        const _bind$5 = seg.file_size;
        let _tmp$2 = 0;
        while (true) {
          const i = _tmp$2;
          if (i < _bind$5) {
            if ((dst + i | 0) < self.memory.length && (seg.file_offset + i | 0) < data.length) {
              const _tmp$3 = self.memory;
              const _tmp$4 = dst + i | 0;
              const _tmp$5 = seg.file_offset + i | 0;
              if (_tmp$4 >>> 0 < _tmp$3.length) {
                _tmp$3[_tmp$4] = _tmp$5 >>> 0 < data.length ? data[_tmp$5] : $oob();
              } else {
                $oob();
              }
            }
            _tmp$2 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$6 = seg.file_size;
        const _bind$7 = seg.mem_size;
        let _tmp$3 = _bind$6;
        while (true) {
          const i = _tmp$3;
          if (i < _bind$7) {
            if ((dst + i | 0) < self.memory.length) {
              const _tmp$4 = self.memory;
              const _tmp$5 = dst + i | 0;
              if (_tmp$5 >>> 0 < _tmp$4.length) {
                _tmp$4[_tmp$5] = 0;
              } else {
                $oob();
              }
            }
            _tmp$3 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_elf.rela_size > 0 && _elf.rela_ent > 0) {
      const rela_count = _elf.rela_size / _elf.rela_ent | 0;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < rela_count) {
          const rela_file_off = _elf.rela_offset + (Math.imul(i, _elf.rela_ent) | 0) | 0;
          if ((rela_file_off + 24 | 0) > data.length) {
            const rela_addr = BigInt.asUintN(64, base + BigInt.asUintN(64, BigInt(rela_file_off)));
            const r_offset = _M0MP36mizchi5wacon4rv643Cpu9load__u64(self, rela_addr);
            const r_info = _M0MP36mizchi5wacon4rv643Cpu9load__u64(self, BigInt.asUintN(64, rela_addr + 8n));
            const r_addend = _M0MP36mizchi5wacon4rv643Cpu9load__u64(self, BigInt.asUintN(64, rela_addr + 16n));
            const r_type = BigInt.asUintN(64, r_info & 4294967295n);
            if (BigInt.asUintN(64, r_type) === BigInt.asUintN(64, 3n)) {
              const target_addr = BigInt.asUintN(64, base + r_offset);
              _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, target_addr, BigInt.asUintN(64, base + r_addend));
            }
          } else {
            const r_offset = _M0FP36mizchi5wacon4rv646read64(data, rela_file_off);
            const r_info = _M0FP36mizchi5wacon4rv646read64(data, rela_file_off + 8 | 0);
            const r_addend = _M0FP36mizchi5wacon4rv646read64(data, rela_file_off + 16 | 0);
            const r_type = BigInt.asUintN(64, r_info & 4294967295n);
            if (BigInt.asUintN(64, r_type) === BigInt.asUintN(64, 3n)) {
              const target_addr = BigInt.asUintN(64, base + r_offset);
              _M0MP36mizchi5wacon4rv643Cpu10store__u64(self, target_addr, BigInt.asUintN(64, base + r_addend));
            }
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    self.pc = BigInt.asUintN(64, base + _elf.entry);
    const _tmp$2 = self.regs;
    if (2 >>> 0 < _tmp$2.length) {
      _tmp$2[2] = BigInt.asUintN(64, BigInt(self.memory.length - 256 | 0));
    } else {
      $oob();
    }
    return true;
  }
}
function _M0FP46mizchi5wacon3cmd4wasm11parse__args(s) {
  const args = new _M0TPB5ArrayGsE([], 0);
  const current = new _M0TPB5ArrayGcE([], 0);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 32) {
        if (current.len > 0) {
          _M0MPC15array5Array4pushGlE(args, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(current.buf, 0, current.len)));
          _M0MPC15array5Array5clearGcE(current);
        }
      } else {
        _M0MPC15array5Array4pushGcE(current, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (current.len > 0) {
    _M0MPC15array5Array4pushGlE(args, _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(current.buf, 0, current.len)));
  }
  return args;
}
(() => {
  const elf_data = _M0FP46mizchi5wacon3cmd4wasm18js__get__elf__data();
  if (elf_data.length === 0) {
    _M0FP46mizchi5wacon3cmd4wasm17js__write__stdout("No ELF data loaded. Set window.__wacon_elf_data\r\n");
    return;
  }
  const argv_str = _M0FP46mizchi5wacon3cmd4wasm13js__get__argv();
  const args = _M0FP46mizchi5wacon3cmd4wasm11parse__args(argv_str);
  const cpu = _M0MP36mizchi5wacon4rv643Cpu3new(16777216);
  _M0MP36mizchi5wacon3vfs3Vfs12init__alpine(cpu.vfs);
  if (!_M0MP36mizchi5wacon4rv643Cpu9load__elf(cpu, elf_data)) {
    _M0FP46mizchi5wacon3cmd4wasm17js__write__stdout("Failed to load ELF\r\n");
    return;
  }
  const str_base = BigInt.asUintN(64, BigInt(cpu.memory.length - 4096 | 0));
  let str_offset = 0n;
  const str_addrs = new _M0TPB5ArrayGlE([], 0);
  const _bind = args.len;
  const _bind$2 = args.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const arg = _bind$2[_];
      const addr = BigInt.asUintN(64, str_base + str_offset);
      _M0MP36mizchi5wacon4rv643Cpu11write__cstr(cpu, addr, arg);
      _M0MPC15array5Array4pushGlE(str_addrs, addr);
      const bytes = _M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(arg, 0, arg.length), false);
      str_offset = BigInt.asUintN(64, str_offset + BigInt.asUintN(64, BigInt(bytes.length + 1 | 0)));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const sp = BigInt.asUintN(64, str_base - 256n);
  _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, sp, BigInt.asUintN(64, BigInt(args.len)));
  const _bind$3 = str_addrs.len;
  const _bind$4 = str_addrs.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const addr = _bind$4[i];
      _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, BigInt.asUintN(64, sp + BigInt.asUintN(64, BigInt(Math.imul(i + 1 | 0, 8) | 0))), addr);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, BigInt.asUintN(64, sp + BigInt.asUintN(64, BigInt(Math.imul(args.len + 1 | 0, 8) | 0))), 0n);
  _M0MP36mizchi5wacon4rv643Cpu10store__u64(cpu, BigInt.asUintN(64, sp + BigInt.asUintN(64, BigInt(Math.imul(args.len + 2 | 0, 8) | 0))), 0n);
  const _tmp$3 = cpu.regs;
  if (2 >>> 0 < _tmp$3.length) {
    _tmp$3[2] = sp;
  } else {
    $oob();
  }
  const elf_info = _M0FP36mizchi5wacon4rv6410parse__elf(elf_data);
  if (elf_info === undefined) {
  } else {
    const _Some = elf_info;
    const _info = _Some;
    const image_base = _info.elf_type === 3 ? _M0FP36mizchi5wacon4rv649pie__base : 0n;
    let compiled = 0;
    const _bind$5 = _info.segments;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$6) {
        const seg = _bind$7[_];
        const base = BigInt.asUintN(64, image_base + seg.vaddr);
        let pc = base;
        const end = BigInt.asUintN(64, base + BigInt.asUintN(64, BigInt(seg.file_size)));
        while (true) {
          if (BigInt.asIntN(64, pc) < BigInt.asIntN(64, end)) {
            const _bind$8 = _M0FP36mizchi5wacon4rv6414compile__block(cpu, pc);
            const _code = _bind$8._0;
            const _block_end = _bind$8._1;
            if (BigInt.asIntN(64, _block_end) > BigInt.asIntN(64, pc)) {
              _M0FP46mizchi5wacon3cmd4wasm18js__install__block(_M0MPC15int645Int6418to__string_2einner(pc, 10), _code);
              compiled = compiled + 1 | 0;
              pc = _block_end;
            } else {
              pc = BigInt.asUintN(64, pc + 2n);
            }
            continue;
          } else {
            break;
          }
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP46mizchi5wacon3cmd4wasm17js__write__stdout(`[JIT: ${_M0MPC13int3Int18to__string_2einner(compiled, 10)} blocks compiled]\r\n`);
  }
  _M0MP36mizchi5wacon4rv643Cpu10run__limit(cpu, 200000000);
  _M0FP46mizchi5wacon3cmd4wasm17js__write__stdout(cpu.stdout);
  if (!cpu.halted) {
    _M0FP46mizchi5wacon3cmd4wasm17js__write__stdout("[timeout: 200M steps]\r\n");
    return;
  } else {
    return;
  }
})();
