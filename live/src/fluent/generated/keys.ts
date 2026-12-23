import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: '4c1786bf11854c8d9b618cb4d98644e6'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'f47e41f9603947d3b6aed9f78e9b2cfb'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: 'e27480f12eef44b49982261d64832bfb'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '26ec77640d4241d3a59f98c0fe075e17'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '3e0b5a567057421da31532814045deed'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'adf53827f136451dab73888ed0f39b35'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: 'c4fedc12752f40d4be0db301396b2a8d'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: 'beb40fb0f19548cda34ee2df5b83546f'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: 'f553a154846c4a13bc0e31928352cc52'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '6b92aec821314525befd6be24325c295'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '86805a41ba054335a4cecd52065afd74'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '2e78f5bf85a54a0fb85dc32f311e94ee'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'def76269ea2a409f8690e16a72e664c5'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '00c8dd90738e41299a328f83e476983b'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '084bfe22e6d444fba7b28ac2969d195b'
                        key: {
                            sys_security_acl: '6b92aec821314525befd6be24325c295'
                            sys_user_role: {
                                id: '1a9633bdf895455abfec522e1f7d046b'
                                key: {
                                    name: 'x_snc_wf_bench.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '09f84618744742849c69eafc304ccb36'
                        key: {
                            sys_security_acl: '2e78f5bf85a54a0fb85dc32f311e94ee'
                            sys_user_role: {
                                id: '1a9633bdf895455abfec522e1f7d046b'
                                key: {
                                    name: 'x_snc_wf_bench.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '1a9633bdf895455abfec522e1f7d046b'
                        key: {
                            name: 'x_snc_wf_bench.operator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '344eb22206db4df29eb968a2a93e01db'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '364a9797d89a48eab575a4c28644e128'
                        key: {
                            application_file: 'eebd48b0844e4c03a37f61a33ea1b023'
                            source_artifact: '47d093cb200842a795ffc537f99f37f8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3d64b6493fba4ff0a08661f8e6a0cdb1'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3e3d7be3a1e542b3916ba73e67548238'
                        key: {
                            application_file: '5f3a43d36d1d4d2c8e24794f05c12d94'
                            source_artifact: '47d093cb200842a795ffc537f99f37f8'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '46f18f00a9494f84950deb5f071cf826'
                        key: {
                            name: 'x_snc_wf_bench_case'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '47d093cb200842a795ffc537f99f37f8'
                        key: {
                            name: 'x_snc_wf_bench_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5501c3ff2064403e9ee5d312e3d922d9'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '5f3a43d36d1d4d2c8e24794f05c12d94'
                        key: {
                            name: 'x_snc_wf_bench/bundle'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '7874c9713f3e4c8d8389052759106cb0'
                        key: {
                            name: 'x_snc_wf_bench_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '78c3dc8e4ae54fa48863c28e6e50e6c7'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7ce63fe1236d4ecd874947c5cab58122'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b30be00d8bc84a4c92b3450300954f49'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'b64d3f2298794501a218490e118b6425'
                        key: {
                            name: 'x_snc_wf_bench/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd163a1c9888c404da6dde72debc5cb49'
                        key: {
                            sys_security_acl: 'adf53827f136451dab73888ed0f39b35'
                            sys_user_role: {
                                id: '1a9633bdf895455abfec522e1f7d046b'
                                key: {
                                    name: 'x_snc_wf_bench.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'd2257f0ae7cd4aba92669182de6a169d'
                        key: {
                            application_file: 'b64d3f2298794501a218490e118b6425'
                            source_artifact: '47d093cb200842a795ffc537f99f37f8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e28ee7f4802946aea2b4fed6ffca61d6'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e891f3e49ddd40dfbf3522114d8b5d25'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ebcf92958268472d8b7d648bd3fd5c97'
                        key: {
                            name: 'x_snc_wf_bench_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'eebd48b0844e4c03a37f61a33ea1b023'
                        key: {
                            endpoint: 'x_snc_wf_bench_live.do'
                        }
                    },
                ]
            }
        }
    }
}
