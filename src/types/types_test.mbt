///|
test "ImageRef::parse with tag" {
  let image = @types.ImageRef::parse("ghcr.io/user/myapp:v1.0")
  debug_inspect(
    image,
    content=(
      #|Some({ registry: "ghcr.io", repository: "user/myapp", tag: "v1.0" })
    ),
  )
}

///|
test "ImageRef::parse default tag" {
  let image = @types.ImageRef::parse("ghcr.io/user/myapp")
  debug_inspect(
    image,
    content=(
      #|Some({ registry: "ghcr.io", repository: "user/myapp", tag: "latest" })
    ),
  )
}

///|
test "ImageRef::parse invalid" {
  let image = @types.ImageRef::parse("noregistry")
  debug_inspect(image, content="None")
}
