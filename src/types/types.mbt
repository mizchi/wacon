///|
/// OCI Content Descriptor
#derive(Debug, Eq)
pub(all) struct Descriptor {
  media_type : String
  digest : String
  size : Int64
}

///|
/// OCI Image Manifest
#derive(Debug, Eq)
pub(all) struct Manifest {
  schema_version : Int32
  media_type : String
  config : Descriptor
  layers : Array[Descriptor]
}

///|
/// OCI Image Config for WASM
#derive(Debug, Eq)
pub(all) struct ImageConfig {
  architecture : String
  os : String
  /// entrypoint module within layers
  entrypoint : String
}

///|
/// Reference to an OCI image
#derive(Debug, Eq)
pub(all) struct ImageRef {
  registry : String
  repository : String
  tag : String
}

///|
pub fn ImageRef::parse(raw : String) -> ImageRef? {
  // Parse "registry/repo:tag" or "repo:tag"
  let parts = raw.split("/").collect()
  if parts.length() < 2 {
    return None
  }
  let registry = parts[0].to_owned()
  // Rejoin remaining parts and split by ":"
  let rest = parts
    .iter()
    .drop(1)
    .map(fn(s) { s.to_owned() })
    .collect()
    .join("/")
  let repo_tag = rest.split(":").collect()
  let repository = repo_tag[0].to_owned()
  let tag = if repo_tag.length() > 1 {
    repo_tag[1].to_owned()
  } else {
    "latest"
  }
  Some(ImageRef::{ registry, repository, tag, })
}

///|
/// OCI Image Index (manifest list) entry
#derive(Debug, Eq)
pub(all) struct ManifestEntry {
  digest : String
  media_type : String
  size : Int64
  platform_arch : String
  platform_os : String
}

///|
/// OCI Image Index (manifest list)
#derive(Debug, Eq)
pub(all) struct ManifestIndex {
  manifests : Array[ManifestEntry]
}

///|
/// Media types for WASM OCI artifacts
pub let wasm_config_media_type : String = "application/vnd.wasm.config.v1+json"

///|
pub let wasm_content_media_type : String = "application/vnd.wasm.content.layer.v1+wasm"

///|
pub let oci_manifest_media_type : String = "application/vnd.oci.image.manifest.v1+json"

///|
pub impl Show for Descriptor with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for Manifest with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for ImageConfig with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for ImageRef with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for ManifestEntry with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
pub impl Show for ManifestIndex with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}
