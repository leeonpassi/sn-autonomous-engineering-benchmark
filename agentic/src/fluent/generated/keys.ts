import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '7001fdb9e8665e6aa084813182142d34': {
                        table: 'sn_aia_usecase'
                        id: '7001fdb9e8665e6aa084813182142d34'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: '19f696939e0c40adb3484f76bde182b8'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: 'c79ac9fb6c244e94881175e1f2361386'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'fae523293b654070882afc1b13b65037'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: 'd5632c6462e640bd9e5fa9388541dd57'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'c4a42afc87a6421b86f4f240793331d8'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '826603e81de24ae592526ebceb97e780'
                    }
                    e22c1ae81719533d95df5a387c3bc666: {
                        table: 'sn_aia_agent'
                        id: 'e22c1ae81719533d95df5a387c3bc666'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: 'aca50677022a4b408d221cdbe2ad7631'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '950b5fb1ac1d497cb25cb923dc2bcd49'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '9a530870d6f4430b8bdbc4605fc39553'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: 'f8d2ca9c4ab444f2a4a6c8afa68a878f'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '261c306ca58e4e0b8ffadad73dc9b251'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'f8c757a601ec440590ac666a95eb27fd'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '5179faeb6b3a4e3aacc056cdcd8f7434'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '5738a8dab60744e190e50a9a14a36de7'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: '6350add4f45749689a1317177c049ba3'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: 'd39651e9a5e04e1f9519ba870bf852f8'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '7b522b4d13c94eca9b24ccfa547310ee'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact'
                        id: '024563a4fbaf482996f1a43bf7b3701f'
                        key: {
                            name: 'x_snc_ai_bench_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '190fea4168e64638bff6ce4b34b0f638'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '222c141fe15a4edfb0c62fc8a4e6bb3a'
                        key: {
                            name: 'x_snc_ai_bench.operator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2579ad76118149afbdb64b43e630cc1a'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '2715f0381ff34c38af8bdd02c30fb58d'
                        key: {
                            application_file: '7659d49faecc4a87804ae80ade4cf8a1'
                            source_artifact: '024563a4fbaf482996f1a43bf7b3701f'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '296c24dbf7114c899a18318d4218bb1a'
                        key: {
                            application_file: 'fc601de595d94796acd4f9620073ff98'
                            source_artifact: '024563a4fbaf482996f1a43bf7b3701f'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '4099a3f197b04d1bbb94fd733dd17229'
                        key: {
                            target_id: '7001fdb9e8665e6aa084813182142d34'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4ee3cd74f43c40a594b22594dfda7b30'
                        key: {
                            name: 'x_snc_ai_bench_case'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '561c40bcb2614288a57f0278d97941bd'
                        key: {
                            application_file: 'e677b4b8bd3c441d9d717891baae8283'
                            source_artifact: '024563a4fbaf482996f1a43bf7b3701f'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '5677ccda4a2f49acb7589dd4a3f777a3'
                        key: {
                            agent: 'e22c1ae81719533d95df5a387c3bc666'
                            tool: 'fce63ee23d664150a2af9f9b997235ae'
                            name: 'x_snc_ai_bench_brief'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '69a8e13e31c149c2a51062b5b0c04eb7'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '7659d49faecc4a87804ae80ade4cf8a1'
                        key: {
                            name: 'x_snc_ai_bench/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7afaa010d57f481b8bfd5200959672fa'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '84d8d8574f094566abb43eebf40a2588'
                        key: {
                            sys_security_acl: '19f696939e0c40adb3484f76bde182b8'
                            sys_user_role: {
                                id: '222c141fe15a4edfb0c62fc8a4e6bb3a'
                                key: {
                                    name: 'x_snc_ai_bench.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '882c2347cb584ece9fcac0a68a9c652d'
                        key: {
                            usecase_configuration: '7001fdb9e8665e6aa084813182142d34'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88da9a53dcbf4ec59188a8cfcf0703dc'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '91ab8b7aff3e4a54aed240c743ad034e'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '91e97744834c4ba391905e988a981814'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '923a834e5e0643ca9f9a45f5e59a8554'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '999e09699cda4f51bb821ee8d95d0e8e'
                        key: {
                            agent: 'e22c1ae81719533d95df5a387c3bc666'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a6916d9b9e8c4ec69716a01da6cd74c1'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'a892031b0622472d942e2d36b87b2e5b'
                        key: {
                            agent: 'e22c1ae81719533d95df5a387c3bc666'
                            tool: 'df1c9a2d7d2341b4b439cf7af087ce02'
                            name: 'x_snc_ai_bench_inspect'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'abc4544179db4783986eb481bbd14ea2'
                        key: {
                            agent: 'e22c1ae81719533d95df5a387c3bc666'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b23618272bea4a0dbe60050b0aac031b'
                        key: {
                            name: 'x_snc_ai_bench_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b61cba5baa8f4bec98980820315ac834'
                        key: {
                            name: 'x_snc_ai_bench_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c1bbda9a249343fc8ca50afa26ed67ff'
                        key: {
                            sys_security_acl: '5738a8dab60744e190e50a9a14a36de7'
                            sys_user_role: {
                                id: '222c141fe15a4edfb0c62fc8a4e6bb3a'
                                key: {
                                    name: 'x_snc_ai_bench.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'ce9266cb2edf4d38a6d0995fd3fcab3e'
                        key: {
                            name: 'Autonomous Engineering Benchmark specialists'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd444b5bf962e4584a4db5681c293092b'
                        key: {
                            sys_security_acl: 'f8c757a601ec440590ac666a95eb27fd'
                            sys_user_role: {
                                id: '222c141fe15a4edfb0c62fc8a4e6bb3a'
                                key: {
                                    name: 'x_snc_ai_bench.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'df1c9a2d7d2341b4b439cf7af087ce02'
                        key: {
                            name: 'x_snc_ai_bench_inspect'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: 'e64e9d7b6eb040d6badeb1eb38778ab6'
                        key: {
                            agent: 'e22c1ae81719533d95df5a387c3bc666'
                            team: {
                                id: 'ce9266cb2edf4d38a6d0995fd3fcab3e'
                                key: {
                                    name: 'Autonomous Engineering Benchmark specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'e677b4b8bd3c441d9d717891baae8283'
                        key: {
                            endpoint: 'x_snc_ai_bench_assist.do'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e8a38ede90af48c490449ceeb3929f4d'
                        key: {
                            sys_security_acl: '950b5fb1ac1d497cb25cb923dc2bcd49'
                            sys_user_role: {
                                id: '222c141fe15a4edfb0c62fc8a4e6bb3a'
                                key: {
                                    name: 'x_snc_ai_bench.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'ed555e769b314f878a1e5f1241d16877'
                        key: {
                            agent: '7001fdb9e8665e6aa084813182142d34'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f6687963919847ac82378c5d83ce2b58'
                        key: {
                            sys_security_acl: 'aca50677022a4b408d221cdbe2ad7631'
                            sys_user_role: {
                                id: '222c141fe15a4edfb0c62fc8a4e6bb3a'
                                key: {
                                    name: 'x_snc_ai_bench.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'fc57d3e0f86845a59c0d9dbadf003c3e'
                        key: {
                            target_id: 'e22c1ae81719533d95df5a387c3bc666'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'fc601de595d94796acd4f9620073ff98'
                        key: {
                            name: 'x_snc_ai_bench/bundle'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'fce63ee23d664150a2af9f9b997235ae'
                        key: {
                            name: 'x_snc_ai_bench_brief'
                        }
                    },
                ]
            }
        }
    }
}
