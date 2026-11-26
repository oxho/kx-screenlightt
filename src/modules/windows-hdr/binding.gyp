{
  "targets": [
    {
      "target_name": "windows-hdr",
      "msvs_settings": {"VCCLCompilerTool": {"AdditionalOptions": ["/utf-8"]}},
      "cflags!": [ ],
      "cflags_cc!": [ ],
      "conditions": [
        ["OS=='win'", {
      	  "sources": [ "windows-hdr.cc" ]
      	}],
      ],
      "include_dirs": [
        "<!@(node -p \"require('node-addon-api').include\")"
      ],
      'defines': [ 'NAPI_CPP_EXCEPTIONS' ],
    }
  ]
}