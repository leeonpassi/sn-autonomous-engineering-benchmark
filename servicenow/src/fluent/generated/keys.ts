import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '007fb0758bd65fa89dc779b17e6718de': {
                        table: 'sn_aia_agent'
                        id: '007fb0758bd65fa89dc779b17e6718de'
                    }
                    '062c3563058e568cbd40bedc4f82fbee': {
                        table: 'sys_script_include'
                        id: '062c3563058e568cbd40bedc4f82fbee'
                    }
                    aa3c1bb2dd705e3eb382f4145b4966eb: {
                        table: 'sn_aia_usecase'
                        id: 'aa3c1bb2dd705e3eb382f4145b4966eb'
                    }
                    'assistant-access': {
                        table: 'sys_security_acl'
                        id: '3125f5488ba343c6ba6cb7ff65154261'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '2fa8abbd049242f39bcb041d9d17b735'
                    }
                    decide: {
                        table: 'sys_ws_operation'
                        id: '79ea3b1a0a4d49589c39e7a1c640f2a8'
                    }
                    'decision-api': {
                        table: 'sys_ws_definition'
                        id: '785292515ff948dab98e9cae6eeb8172'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: 'e222e1ff57874bc5bade26e15e347a59'
                    }
                    engine: {
                        table: 'sys_script_include'
                        id: '3357d800359a4d16a3d4905323383ef0'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '3834eb7ceb424f0bb8b8108dcef6d8ea'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: 'da3cc56438c64f659dc15c1d9cf7547f'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '311638da8d5b418b9d410659279d4bef'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: '7ef3b9e425bc4968b060498aec881258'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: 'de0c0cd22f9446ed8aa618260e0e0f5b'
                    }
                    lookup: {
                        table: 'sys_ws_operation'
                        id: '3294a6db77ef463da2b0e367afb32947'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: 'ef2cb9382d914098ba408a7d5a26a027'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: 'ac1a31ae4fa2477787c0af563b1201d3'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: '9225fb56dfb942c096b4aeeef1b66c13'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'e81ed0c9dffc48779021db435e68a70b'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '73336288de5f43fc9fc79187413c2deb'
                    }
                    'page-access': {
                        table: 'sys_security_acl'
                        id: '4c23a91448e745548d4f24eed5f61ca8'
                    }
                    protocol: {
                        table: 'sys_ws_operation'
                        id: '486fc3a38d554862b36501f6984ded0a'
                    }
                    'review-create': {
                        table: 'sys_security_acl'
                        id: '14f338aafad74b7a9a59fbd510075852'
                    }
                    'review-delete': {
                        table: 'sys_security_acl'
                        id: '314a856ecab8491d9dd27b60201c4d42'
                    }
                    'review-read': {
                        table: 'sys_security_acl'
                        id: 'ee468ab01ca84c56a66a4c7998251a57'
                    }
                    'review-write': {
                        table: 'sys_security_acl'
                        id: '16102d18c54b477dbc9935b90f9deda6'
                    }
                    'run-create': {
                        table: 'sys_security_acl'
                        id: '335652f870d640ee82125458e02d5d31'
                    }
                    'run-delete': {
                        table: 'sys_security_acl'
                        id: '446b4cf3b53247b894a40692aa2000af'
                    }
                    'run-read': {
                        table: 'sys_security_acl'
                        id: '510f841a87fa4b218cf7d43f807cef23'
                    }
                    'run-write': {
                        table: 'sys_security_acl'
                        id: 'fa83f90af1bb442092359f6cf2925760'
                    }
                    scorecard: {
                        table: 'sys_script_include'
                        id: '09e4a54133ca4ad7a2cbbc1e12363ffd'
                    }
                    src_server_agent_server_js: {
                        table: 'sys_module'
                        id: '80a2aef3534d430995fcd298d7888c60'
                    }
                    src_server_DecisionLookup_server_js: {
                        table: 'sys_module'
                        id: '085584787f7a4349a8be4fa9544356a9'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: 'efe432adc4204d93b989833b9dd53f7a'
                    }
                    src_server_engine_server_js: {
                        table: 'sys_module'
                        id: '8d6202fa89b54f3dac5c35b553bf1ad5'
                    }
                    src_server_lookup_server_js: {
                        table: 'sys_module'
                        id: 'de878093acc74f0d8f6a6436f226d134'
                    }
                    src_server_mcp_server_js: {
                        table: 'sys_module'
                        id: '5b4c131f0ffa495691bf030dec2585ac'
                    }
                    src_server_run_server_js: {
                        table: 'sys_module'
                        id: '5a87762fc17e4b498a0b885971e7ba9a'
                    }
                    src_server_scorecard_server_js: {
                        table: 'sys_module'
                        id: 'c5cb8ebea9224c3e968c783eb9b9de17'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: '021cec57e480416e86468f287e62cc73'
                    }
                    'workflow-access': {
                        table: 'sys_security_acl'
                        id: '59d4aa434e334c37b370b888baf889cd'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '00bae83043704ef9a0d7d701e31ab699'
                        key: {
                            application_file: '995e8f2d689e45aaa70d45748734621c'
                            source_artifact: 'cd70b882c7c74b51905c05abb4642461'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '041cd5960f6c499d89cff7560720ee05'
                        key: {
                            sys_security_acl: '59d4aa434e334c37b370b888baf889cd'
                            sys_user_role: {
                                id: '1e0e3ca09f83488fb65ee3b260e3c596'
                                key: {
                                    name: 'x_snc_lp_bench.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '04f3f71fe1d542d5a9efec2cc0976958'
                        key: {
                            sys_security_acl: '021cec57e480416e86468f287e62cc73'
                            sys_user_role: {
                                id: '1e0e3ca09f83488fb65ee3b260e3c596'
                                key: {
                                    name: 'x_snc_lp_bench.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '053d697b7bc845f6b9032adeb2fca410'
                        key: {
                            name: 'x_snc_lp_bench_review'
                            element: 'reviewer_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '097ee8eedc0e4703a0559970423ced00'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'snapshot'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0a7ed9f6c8d84eafb248668f7e51f99b'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'result_json'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0dd4994e19a14ab88f77795c6e498fc5'
                        key: {
                            name: 'x_snc_lp_bench_review'
                            element: 'run_id'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '0e47ae5576ea495da0317ae33a8562d7'
                        key: {
                            agent: 'aa3c1bb2dd705e3eb382f4145b4966eb'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '1266f1e1be3745f7b9f3ca7c2bb60f97'
                        key: {
                            application_file: '6e4b794955bd4b1a9508432fce7d7721'
                            source_artifact: 'cd70b882c7c74b51905c05abb4642461'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '13166b8f34274d66883b61abac5fc74e'
                        key: {
                            name: 'x_snc_lp_bench_run'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '133178385584492e855981b1c63bb5cc'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '184ccb30bc1647f2b75915dadb3a4bbb'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1cd9c35a266b476598276fc0d7c6cc8e'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d7472f4d0bb4038a9b8a94d9a39a689'
                        key: {
                            name: 'x_snc_lp_bench_review'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '1e0e3ca09f83488fb65ee3b260e3c596'
                        key: {
                            name: 'x_snc_lp_bench.requester'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '206d619e26004451899d8368804ca95c'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '295700d7b6a643a1b022c761f56f7b50'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'key_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b4893589cc24cd3a5c8d173fc4290a1'
                        key: {
                            name: 'x_snc_lp_bench_review'
                            element: 'verdict'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3143c41cff4a4b54a784539a02955f15'
                        key: {
                            application_file: 'b0a2e5a44eaf4149a5269049ed30d655'
                            source_artifact: 'cd70b882c7c74b51905c05abb4642461'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '319f52a0c8224458a8f2c97ac8d6624e'
                        key: {
                            name: 'x_snc_lp_bench_run'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3649ca683e8a4634a3c69441b0f0f224'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '486f12ee165b412ca8d6fbc8933c08ef'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '489229ea6b914734abd89a426ce4ad81'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '4a827c0ccb22499691d200a9a8dd9b53'
                        key: {
                            name: 'x_snc_lp_bench/vendor-react-dom--37d902c4.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '517c57cae83544009a08ad5efdb6d6ad'
                        key: {
                            sys_security_acl: 'e81ed0c9dffc48779021db435e68a70b'
                            sys_user_role: {
                                id: '1e0e3ca09f83488fb65ee3b260e3c596'
                                key: {
                                    name: 'x_snc_lp_bench.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '54ebfdb00a4a49b1b467e8cfbfb8f2dd'
                        key: {
                            application_file: 'c12ff87974de4a18a6e9d6032266e07f'
                            source_artifact: 'cd70b882c7c74b51905c05abb4642461'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '57130b7b682e48e1ad172960e24c6c63'
                        key: {
                            agent: '007fb0758bd65fa89dc779b17e6718de'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '5751c0b0ed9845e2bcaef06fc109faac'
                        key: {
                            agent: '007fb0758bd65fa89dc779b17e6718de'
                            tool: 'bf178aec575a46fc9f0af903387d8f91'
                            name: 'x_snc_lp_bench_evaluate'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59f55b20bc9f44fcb925406a28b46043'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '5cdd5dae584e4d5eb0a48dcb75525ead'
                        key: {
                            agent: '007fb0758bd65fa89dc779b17e6718de'
                            team: {
                                id: 'cefa35d41a9a43d2827fec9e57049c10'
                                key: {
                                    name: 'Autonomous Engineering Benchmark Reviewers'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '6b544175836c4772b42c3596741fbf63'
                        key: {
                            name: 'x_snc_lp_bench.reviewer'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '6e4b794955bd4b1a9508432fce7d7721'
                        key: {
                            name: 'x_snc_lp_bench/main'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '74bbb24f5a6f48f0b59df9f7a606fa7f'
                        key: {
                            name: 'x_snc_lp_bench_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '753c6b65bf184e2d91e15f0f7ec8ce0b'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '7589a901cc7442839ade7e10bf5a9877'
                        key: {
                            application_file: '4a827c0ccb22499691d200a9a8dd9b53'
                            source_artifact: 'cd70b882c7c74b51905c05abb4642461'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7886c048bf394b9aa3fe108a53c57795'
                        key: {
                            name: 'x_snc_lp_bench_review'
                            element: 'run_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '7a0ab3df0df34b42a6137aae7bba4744'
                        key: {
                            target_id: '007fb0758bd65fa89dc779b17e6718de'
                            version_name: 'Evidence policy'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '84342f0824174287bb268d7d41907c18'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'owner_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '98acd4c5b1d24c7d97ea67dd52e1236b'
                        key: {
                            sys_security_acl: '3125f5488ba343c6ba6cb7ff65154261'
                            sys_user_role: {
                                id: '1e0e3ca09f83488fb65ee3b260e3c596'
                                key: {
                                    name: 'x_snc_lp_bench.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '995e8f2d689e45aaa70d45748734621c'
                        key: {
                            endpoint: 'x_snc_lp_bench_workbench.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '99b4766221dc42249e0483833cc6bb40'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9a6fd115fd31482a99eee987b28127ff'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'result_json'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9b9dfb9ae6ba49e68a7f41f6dffb8f1f'
                        key: {
                            sys_security_acl: '4c23a91448e745548d4f24eed5f61ca8'
                            sys_user_role: {
                                id: '1e0e3ca09f83488fb65ee3b260e3c596'
                                key: {
                                    name: 'x_snc_lp_bench.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9cb303949e1e474a8934ec8c5bdea655'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a5fa20c66e3f469498590da676b57daf'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'key_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a66d4b585fac46fa939b7ca70a4cb7b5'
                        key: {
                            name: 'x_snc_lp_bench_review'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'b0a2e5a44eaf4149a5269049ed30d655'
                        key: {
                            name: 'x_snc_lp_bench/main.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b3fccdba9ea14f658fd554d1830be613'
                        key: {
                            sys_security_acl: '311638da8d5b418b9d410659279d4bef'
                            sys_user_role: {
                                id: '1e0e3ca09f83488fb65ee3b260e3c596'
                                key: {
                                    name: 'x_snc_lp_bench.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bac0fccab111425c8e67f1ea31a63a17'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bc2f4a930e10415ab8210b606ed5b18a'
                        key: {
                            name: 'x_snc_lp_bench_review'
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'be1dfba8b3bf44d9b2f1db3b631d98c6'
                        key: {
                            name: 'x_snc_lp_bench_request'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'bf178aec575a46fc9f0af903387d8f91'
                        key: {
                            name: 'x_snc_lp_bench_evaluate'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'c12ff87974de4a18a6e9d6032266e07f'
                        key: {
                            name: 'x_snc_lp_bench/vendor-react-dom--37d902c4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c240757624f949739d92ee45b0939535'
                        key: {
                            name: 'x_snc_lp_bench_review'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c35401cbe548404599ed3fc27dbde918'
                        key: {
                            name: 'x_snc_lp_bench_review'
                            element: 'reviewer_id'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'cd70b882c7c74b51905c05abb4642461'
                        key: {
                            name: 'x_snc_lp_bench_workbench.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'cefa35d41a9a43d2827fec9e57049c10'
                        key: {
                            name: 'Autonomous Engineering Benchmark Reviewers'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'e1238ee895244391b2bf0832dc0f2f31'
                        key: {
                            name: 'x_snc_lp_bench_review'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'e31b3737222242b197e6ccf55b64787a'
                        key: {
                            target_id: 'aa3c1bb2dd705e3eb382f4145b4966eb'
                            version_name: 'Read-only analysis'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e7e046c063a347fc8711cf55808ad4ec'
                        key: {
                            name: 'x_snc_lp_bench_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: 'f2c01a69885b49e58d46841913d9ff00'
                        key: {
                            rest_message: '3834eb7ceb424f0bb8b8108dcef6d8ea'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: 'f5e4d36360294271a2667443f3ece7f8'
                        key: {
                            usecase_configuration: 'aa3c1bb2dd705e3eb382f4145b4966eb'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fc0a52dcb7604dccabf69ddc83d4ff38'
                        key: {
                            name: 'x_snc_lp_bench_run'
                            element: 'owner_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'fcb1b145f5fe4c53b8f55c3f9e88d1a7'
                        key: {
                            agent: '007fb0758bd65fa89dc779b17e6718de'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ffe6fc062faa424a9e75945d8e9f5d98'
                        key: {
                            sys_security_acl: '311638da8d5b418b9d410659279d4bef'
                            sys_user_role: {
                                id: '6b544175836c4772b42c3596741fbf63'
                                key: {
                                    name: 'x_snc_lp_bench.reviewer'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
