// Generated from openapi.yaml with npm run generate.
export interface paths {
    "/v1/devices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询设备清单 */
        get: operations["listDevices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/devices/{device_id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                device_id: components["parameters"]["DeviceId"];
            };
            cookie?: never;
        };
        /** 查询设备详情 */
        get: operations["getDevice"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/devices/{device_id}/recovery": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                device_id: components["parameters"]["DeviceId"];
            };
            cookie?: never;
        };
        /**
         * 查询当前纳管周期和最近一次回收
         * @description 需要 devices:read 权限，沿用设备组范围。只读，调用方应核对本次操作 ID、原注册 ID 和新注册 ID。此结果不能单独用于放行库存。
         */
        get: operations["getDeviceRecovery"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/configuration-profiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询已发布的配置版本 */
        get: operations["listConfigurationProfiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/software-packages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询已发布的签名软件包版本 */
        get: operations["listSoftwarePackages"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/deployments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 提交已发布版本的部署
         * @description 受理时保存版本及目标设备的快照。授权范围内的未就绪或不兼容设备按台报告结果。JSON 请求体最多 256 KiB。
         */
        post: operations["createDeployment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/deployments/{deployment_id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                deployment_id: components["parameters"]["DeploymentId"];
            };
            cookie?: never;
        };
        /** 查询部署总体进度 */
        get: operations["getDeployment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/deployments/{deployment_id}/devices": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                deployment_id: components["parameters"]["DeploymentId"];
            };
            cookie?: never;
        };
        /** 查询逐台设备的部署结果 */
        get: operations["listDeploymentDevices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 组织概览
         * @description inventory:read
         */
        get: operations["organizationOverview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询设备与待纳管设备
         * @description inventory:read
         */
        get: operations["organizationDevices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/device-groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 可选设备组（至多 100 项）
         * @description inventory:read
         */
        get: operations["availableGroups"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 设备详情、命令与回收状态
         * @description inventory:read
         */
        get: operations["deviceDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/inventory-refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 刷新设备清单
         * @description inventory:refresh
         */
        post: operations["refreshInventory"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/mac": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Mac 管理权限、通道与操作记录
         * @description mac:manage
         */
        get: operations["macContext"];
        put?: never;
        /**
         * MDM 命令、DDM 发布、回执与状态报告
         * @description mac:manage · prepare 配置下次注册的权限。command 使用 name 和 fields，publish 使用 declarations 与当前 revision。查询使用 reference。 · prepare command publish documents receipt report
         */
        post: operations["manageMac"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/blueprints": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 设备与用户蓝图、版本、分配和 Apple 关联
         * @description blueprints:manage · source 取 llvik 或 apple。设备和用户共用 kind 字段。下发前读取 targets，提交 id、revision、device、enrollment、serial、channel、expected 和 confirmed。 · list get create update delete targets apply withdraw links catalog add remove
         */
        post: operations["manageBlueprints"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/operations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 智能组、任务、工作流、健康、告警、安全策略与组织设置
         * @description operations:manage · save 的 kind 为 group、policy、alert 或 workflow。修改须提交 id、revision 和 confirmed。运行先 preview，再用 token 与唯一 request 启动 launch。 · overview health jobs incidents audit save delete preview launch cancel retry continue fix scan ack settings
         */
        post: operations["organizationOperations"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/system-updates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询更新状态与可用版本
         * @description updates:manage
         */
        get: operations["updateStatus"];
        put?: never;
        /**
         * 安排 macOS 更新
         * @description updates:manage
         */
        post: operations["scheduleUpdate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/system-updates/{update_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询系统更新任务
         * @description updates:manage
         */
        get: operations["updateDetail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/recovery": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 启动回收预检
         * @description recovery:manage
         */
        post: operations["startPreflight"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/recovery/{preflight_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询回收预检
         * @description recovery:manage
         */
        get: operations["readPreflight"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/recovery/{preflight_id}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 确认回收预检
         * @description recovery:manage
         */
        post: operations["confirmPreflight"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/recovery/{preflight_id}/execution": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 回收执行与恢复状态
         * @description recovery:manage
         */
        get: operations["recoveryExecution"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/recovery/{preflight_id}/execute": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 执行已审批的回收与抹除
         * @description recovery:manage
         */
        post: operations["executeRecovery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/recovery/{preflight_id}/manual-verification": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 提交现场复核
         * @description recovery:manage
         */
        post: operations["verifyRecovery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/recovery/{preflight_id}/activation-lock": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 核对激活锁
         * @description recovery:manage
         */
        post: operations["lookupActivationLock"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/recovery/{preflight_id}/resolve-lock": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 处理激活锁
         * @description recovery:manage
         */
        post: operations["resolveActivationLock"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/laps-policy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 本地管理员密码轮换策略
         * @description credentials:manage
         */
        get: operations["getLapsPolicy"];
        /**
         * 设置密码轮换周期
         * @description credentials:manage
         */
        put: operations["updateLapsPolicy"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/laps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询本地管理员密码状态
         * @description credentials:manage
         */
        get: operations["getLaps"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/laps/reveal": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 查看本地管理员密码
         * @description credentials:manage
         */
        post: operations["revealLaps"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/filevault": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询FileVault状态
         * @description credentials:manage
         */
        get: operations["getFileVault"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/filevault/collect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 采集FileVault
         * @description credentials:manage
         */
        post: operations["collectFileVault"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/bypass-code": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询激活锁绕过码状态
         * @description credentials:manage
         */
        get: operations["getBypassCode"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/bypass-code/collect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 采集激活锁绕过码
         * @description credentials:manage
         */
        post: operations["collectBypassCode"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/bypass-code/reveal": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 查看激活锁绕过码
         * @description credentials:manage
         */
        post: operations["revealBypassCode"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/laps/rotate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 立即轮换本地管理员密码
         * @description credentials:manage
         */
        post: operations["rotateLaps"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/filevault/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 导出 FileVault 密钥托管记录
         * @description credentials:manage
         */
        post: operations["exportFileVault"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/filevault/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 验证 FileVault 恢复密钥
         * @description credentials:manage
         */
        post: operations["verifyFileVault"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/devices/{device_id}/filevault/rotation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查看 FileVault 轮换策略
         * @description credentials:manage
         */
        get: operations["fileVaultPolicy"];
        put?: never;
        /**
         * 设置 FileVault 轮换策略
         * @description credentials:manage · prepare enable disable resolve
         */
        post: operations["rotateFileVault"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/configuration-profiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 已发布配置描述文件
         * @description releases:manage
         */
        get: operations["organizationProfiles"];
        put?: never;
        /**
         * 发布配置描述文件
         * @description releases:manage
         */
        post: operations["publishProfiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/software-packages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 已发布软件包
         * @description releases:manage
         */
        get: operations["organizationPackages"];
        put?: never;
        /**
         * 发布软件包
         * @description releases:manage · 先查询软件包列表。requires_proof 为 true 时必须附带签名验证凭据。只有 accepts_proof 或 requires_proof 为 true 时才可提供该请求头。
         */
        post: operations["publishPackages"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/deployments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 组织部署记录
         * @description deployments:manage
         */
        get: operations["organizationDeployments"];
        put?: never;
        /**
         * 提交组织部署
         * @description deployments:manage
         */
        post: operations["submitDeployment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/deployments/{deployment_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 部署详情
         * @description deployments:manage
         */
        get: operations["organizationDeployment"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/deployments/{deployment_id}/devices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 部署逐台验证结果
         * @description deployments:manage
         */
        get: operations["deploymentResults"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * ADE 与 Apple 接入状态
         * @description apple:manage
         */
        get: operations["appleSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/exchange": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 生成 ADE 交换证书
         * @description apple:manage
         */
        post: operations["prepareAde"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/token/{exchange_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 导入 ADE 服务器令牌
         * @description apple:manage
         */
        post: operations["importAdeToken"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/profiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 自动注册模板
         * @description apple:manage
         */
        get: operations["adeProfiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/profiles/{profile_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 创建注册模板
         * @description apple:manage
         */
        post: operations["createAdeProfile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/profiles/{profile_id}/assign": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 分配注册模板
         * @description apple:manage
         */
        post: operations["assignAdeProfile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/apns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 推送证书与接入请求
         * @description apple:manage
         */
        get: operations["apnsState"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/apns/{request_id}/artifact": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 下载已签名的推送证书申请
         * @description apple:manage
         */
        get: operations["downloadCsr"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/apns/{request_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * APNs 提交 CSR
         * @description apple:manage
         */
        post: operations["submitCsr"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/apns/{request_id}/certificate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * APNs 登记证书
         * @description apple:manage
         */
        post: operations["attachCertificate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/apns/{request_id}/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * APNs 导入证书
         * @description apple:manage
         */
        post: operations["importCertificate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/apns/{request_id}/pair": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * APNs 导入加密证书对
         * @description apple:manage
         */
        post: operations["importPair"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/apns/{request_id}/p12": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * APNs 导入加密 P12
         * @description apple:manage
         */
        post: operations["importP12"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/apple/business": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Apple 商务连接状态
         * @description apple:manage
         */
        get: operations["appleBusinessStatus"];
        put?: never;
        /**
         * Apple 商务资源、迁移和事件管理
         * @description apple:manage · status connect disconnect devices servers audit webhooks subscribe webhook pause resume unsubscribe deliveries ping retry device server serials care lock assigned activity assign unassign migrate reschedule cancelMigration
         */
        post: operations["manageAppleBusiness"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/settings/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 组织成员
         * @description organization:admin
         */
        get: operations["members"];
        put?: never;
        /**
         * 添加或更新成员
         * @description organization:admin
         */
        post: operations["saveMember"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/settings/members/{member_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 成员详情
         * @description organization:admin
         */
        get: operations["member"];
        put?: never;
        post?: never;
        /**
         * 撤销成员
         * @description organization:admin
         */
        delete: operations["removeMember"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/settings/device-groups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 管理设备组
         * @description organization:admin
         */
        get: operations["groups"];
        put?: never;
        /**
         * 创建设备组
         * @description organization:admin
         */
        post: operations["createGroup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/settings/device-groups/{group_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 设备组详情
         * @description organization:admin
         */
        get: operations["group"];
        /**
         * 更新设备组
         * @description organization:admin
         */
        put: operations["updateGroup"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/settings/audit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 组织活动审计
         * @description logs:read
         */
        get: operations["organizationAudit"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/service-accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * API 密钥列表
         * @description organization:admin
         */
        get: operations["serviceAccounts"];
        put?: never;
        /**
         * 创建 API 密钥
         * @description organization:admin
         */
        post: operations["createServiceAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/service-accounts/audit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 密钥变更历史
         * @description organization:admin
         */
        get: operations["serviceAudit"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/service-accounts/{account_id}/rotate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 轮换 API 密钥
         * @description organization:admin
         */
        post: operations["rotateServiceAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/service-accounts/{account_id}/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 撤销 API 密钥
         * @description organization:admin
         */
        post: operations["revokeServiceAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/webhooks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 事件订阅列表
         * @description webhooks:manage
         */
        get: operations["subscriptions"];
        put?: never;
        /**
         * 创建事件订阅
         * @description webhooks:manage
         */
        post: operations["createSubscription"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/webhooks/{subscription_id}/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 验证接收地址
         * @description webhooks:manage
         */
        post: operations["verifySubscription"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/webhooks/{subscription_id}/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 停用事件订阅
         * @description webhooks:manage
         */
        post: operations["disableSubscription"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/api-logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询请求日志
         * @description logs:read
         */
        get: operations["apiLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/organizations/{organization_id}/api-catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 管理 API 目录与调试模板
         * @description logs:read
         */
        get: operations["apiCatalog"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface webhooks {
    "device.enrolled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 本轮设备首次建立 MDM 命令通道 */
        post: operations["onDeviceEnrolled"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "deployment.finished": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 部署的全部目标设备进入终态 */
        post: operations["onDeploymentFinished"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "alert.opened": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 设备满足告警规则 */
        post: operations["onAlertOpened"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "alert.resolved": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 设备告警恢复或规则不再匹配 */
        post: operations["onAlertResolved"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface components {
    schemas: {
        /** Format: uuid */
        Id: string;
        CursorPage: {
            /** @description 下一页游标，列表结束时为空值。 */
            next_cursor: string | null;
        };
        /** @enum {string} */
        EnrollmentStatus: "awaiting_mdm" | "managed" | "unenrolled";
        Device: {
            device_id: components["schemas"]["Id"];
            serial_number: string;
            model: string | null;
            os_version: string | null;
            enrollment_status: components["schemas"]["EnrollmentStatus"];
            /** Format: date-time */
            last_check_in_at: string | null;
        };
        DeviceRecovery: {
            tenant_id: components["schemas"]["Id"];
            device_id: components["schemas"]["Id"];
            serial_number: string;
            /** Format: date-time */
            observed_at: string;
            /** Format: uuid */
            enrollment_id: string | null;
            enrollment_status: components["schemas"]["EnrollmentStatus"];
            /** @description 当前注册实际使用的 ADE 模板是否配置自动设置。不能据此推断下一次的分配。 */
            auto_advance: boolean;
            /** @description 自动设置仍缺失的受管管理员或 Bootstrap Token 证据。未使用自动设置时为空。 */
            setup_block: string | null;
            execution: null | components["schemas"]["RecoveryExecution"];
        };
        RecoveryExecution: {
            id: components["schemas"]["Id"];
            /** @enum {string} */
            state: "queued" | "dispatched" | "awaiting_reenrollment" | "stopped" | "failed" | "manual_review" | "blocked" | "reenrolled";
            source_enrollment_id: components["schemas"]["Id"];
            /** Format: uuid */
            successor_enrollment_id: string | null;
            /** @enum {string|null} */
            restore_state: "waiting_for_successor" | "restoring" | "blocked" | "delivery_ready" | null;
            /** @description 只返回阻塞原因代码。激活锁、FileVault、平台访问及租约隔离需分别核验。 */
            blocker: string | null;
            /**
             * Format: date-time
             * @description 当前恢复仍可确认时的时间。证据失效后返回空值。
             */
            ready_at: string | null;
        };
        PublishedVersion: {
            version_id: components["schemas"]["Id"];
            name: string;
            version: string;
        };
        CreateDeployment: {
            version_id: components["schemas"]["Id"];
            target: {
                device_ids: components["schemas"]["Id"][];
            } | {
                device_group_id: components["schemas"]["Id"];
            };
        };
        Deployment: {
            deployment_id: components["schemas"]["Id"];
            version_id: components["schemas"]["Id"];
            /**
             * @description 所有目标设备进入终态且部署完成后为 finished
             * @enum {string}
             */
            status: "accepted" | "running" | "finished";
            /** Format: date-time */
            created_at: string;
            /**
             * Format: date-time
             * @description 整项部署的完成时间，待完成时为 null
             */
            finished_at?: string | null;
            summary: components["schemas"]["DeploymentSummary"];
        };
        DeploymentSummary: {
            pending: number;
            verified: number;
            failed: number;
            expired: number;
        };
        DeploymentDevice: {
            device_id: components["schemas"]["Id"];
            /** @enum {string|null} */
            command_status: "waiting" | "dispatched" | "deferred" | "acknowledged" | "failed" | "expired" | null;
            /** @enum {string} */
            verification_status: "pending" | "verified" | "failed" | "expired";
            /** Format: date-time */
            updated_at: string;
            failure?: {
                stage: string;
                reason: string;
            } | null;
        };
        Event: {
            event_id: components["schemas"]["Id"];
            /** @enum {string} */
            type: "device.enrolled" | "deployment.finished" | "alert.opened" | "alert.resolved";
            object_id: components["schemas"]["Id"];
            status: string;
            /** Format: date-time */
            occurred_at: string;
        };
        ApiError: {
            code: string;
            message: string;
            request_id: components["schemas"]["Id"];
        };
    };
    responses: {
        /** @description 请求未成功 */
        Error: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["ApiError"];
            };
        };
        /** @description 已发布、可用于提交部署的版本清单 */
        PublishedVersions: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["CursorPage"] & {
                    items: components["schemas"]["PublishedVersion"][];
                };
            };
        };
    };
    parameters: {
        /** @description 直接使用上一页返回的 next_cursor。请求第一页时省略。 */
        Cursor: string;
        Limit: number;
        DeviceId: components["schemas"]["Id"];
        DeploymentId: components["schemas"]["Id"];
        WebhookSignature: string;
        WebhookTimestamp: string;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listDevices: {
        parameters: {
            query?: {
                /** @description 直接使用上一页返回的 next_cursor。请求第一页时省略。 */
                cursor?: components["parameters"]["Cursor"];
                limit?: components["parameters"]["Limit"];
                /** @description 按完整序列号忽略大小写匹配。最多 128 个 UTF-16 单元，且须包含非空白字符。 */
                serial_number?: string;
                device_group_id?: components["schemas"]["Id"];
                enrollment_status?: components["schemas"]["EnrollmentStatus"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 已建立过 MDM 命令通道的设备及其当前纳管状态 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPage"] & {
                        items: components["schemas"]["Device"][];
                    };
                };
            };
            default: components["responses"]["Error"];
        };
    };
    getDevice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                device_id: components["parameters"]["DeviceId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 设备详情 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Device"];
                };
            };
            default: components["responses"]["Error"];
        };
    };
    getDeviceRecovery: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                device_id: components["parameters"]["DeviceId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 查询时点的注册和回收状态 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DeviceRecovery"];
                };
            };
            default: components["responses"]["Error"];
        };
    };
    listConfigurationProfiles: {
        parameters: {
            query?: {
                /** @description 直接使用上一页返回的 next_cursor。请求第一页时省略。 */
                cursor?: components["parameters"]["Cursor"];
                limit?: components["parameters"]["Limit"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["PublishedVersions"];
            default: components["responses"]["Error"];
        };
    };
    listSoftwarePackages: {
        parameters: {
            query?: {
                /** @description 直接使用上一页返回的 next_cursor。请求第一页时省略。 */
                cursor?: components["parameters"]["Cursor"];
                limit?: components["parameters"]["Limit"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: components["responses"]["PublishedVersions"];
            default: components["responses"]["Error"];
        };
    };
    createDeployment: {
        parameters: {
            query?: never;
            header: {
                /** @description 同一服务账号用同一键重复提交相同请求时，返回原部署 ID。键最多 160 个 UTF-16 单元。 */
                "Idempotency-Key": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateDeployment"];
            };
        };
        responses: {
            /** @description 已受理部署，可用部署 ID 查询进度 */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deployment_id: components["schemas"]["Id"];
                    };
                };
            };
            /** @description 提交权限不足，或目标范围超出服务账号的权限 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            /** @description 同一服务账号用相同的幂等键提交了不同内容 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiError"];
                };
            };
            default: components["responses"]["Error"];
        };
    };
    getDeployment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                deployment_id: components["parameters"]["DeploymentId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 状态和完成时间对应整项部署，设备汇总仅包括调用者有权查看的目标 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Deployment"];
                };
            };
            default: components["responses"]["Error"];
        };
    };
    listDeploymentDevices: {
        parameters: {
            query?: {
                /** @description 直接使用上一页返回的 next_cursor。请求第一页时省略。 */
                cursor?: components["parameters"]["Cursor"];
                limit?: components["parameters"]["Limit"];
            };
            header?: never;
            path: {
                deployment_id: components["parameters"]["DeploymentId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 调用者有权查看的设备结果 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CursorPage"] & {
                        items: components["schemas"]["DeploymentDevice"][];
                    };
                };
            };
            default: components["responses"]["Error"];
        };
    };
    organizationOverview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    organizationDevices: {
        parameters: {
            query?: {
                serial?: string;
                state?: string;
                group?: string;
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        devices: ({
                            /** Format: uuid */
                            device_id: string;
                            serial_number: string;
                            model: string | null;
                            os_version: string | null;
                            ade_assigned: boolean;
                            last_seen_at: string | null;
                            enrollment_status: string;
                        } & {
                            [key: string]: unknown;
                        })[];
                        next_cursor: string | null;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    availableGroups: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        groups: ({
                            /** Format: uuid */
                            id: string;
                            name: string;
                        } & {
                            [key: string]: unknown;
                        })[];
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    deviceDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    refreshInventory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    macContext: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    manageMac: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    action: "prepare" | "command" | "publish" | "documents" | "receipt" | "report";
                    /** Format: uuid */
                    enrollment_id?: string | null;
                    serial_number?: string;
                    confirmed?: boolean;
                    /** Format: uuid */
                    request_id?: string;
                    channel?: string;
                    name?: string;
                    fields?: {
                        [key: string]: unknown;
                    };
                    revision?: string | null;
                    declarations?: unknown[];
                    /** Format: uuid */
                    reference?: string;
                    enabled?: boolean;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    manageBlueprints: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    source: "llvik" | "apple";
                    /** @enum {string} */
                    action: "list" | "get" | "create" | "update" | "delete" | "targets" | "apply" | "withdraw" | "links" | "catalog" | "add" | "remove";
                    /** @enum {string} */
                    kind?: "device" | "user";
                    name?: string;
                    declarations?: unknown[];
                    id?: string;
                    /** Format: uuid */
                    revision?: string;
                    /** Format: uuid */
                    device?: string;
                    /** Format: uuid */
                    enrollment?: string;
                    serial?: string;
                    channel?: string;
                    expected?: string | null;
                    confirmed?: boolean;
                    description?: string;
                    cursor?: string;
                    search?: string;
                    account?: string;
                    relation?: string;
                    snapshot?: string;
                    replace?: boolean;
                    ids?: string[];
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    organizationOperations: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    action: "overview" | "health" | "jobs" | "incidents" | "audit" | "save" | "delete" | "preview" | "launch" | "cancel" | "retry" | "continue" | "fix" | "scan" | "ack" | "settings";
                    kind?: string;
                    page?: number;
                    state?: string;
                    name?: string;
                    config?: {
                        [key: string]: unknown;
                    };
                    enabled?: boolean;
                    confirmed?: boolean;
                    /** Format: uuid */
                    id?: string;
                    /** Format: uuid */
                    revision?: string;
                    /** Format: uuid */
                    device?: string;
                    /** Format: uuid */
                    request?: string;
                    token?: string;
                    offline_minutes?: number;
                    interval_minutes?: number;
                    timeout_hours?: number;
                    target?: string;
                    /** Format: uuid */
                    group?: string;
                    /** Format: uuid */
                    enrollment?: string;
                    search?: string;
                    /** Format: uuid */
                    job?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    updateStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    scheduleUpdate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                    serial_number?: string;
                    confirmed?: boolean;
                    /** Format: uuid */
                    request_id?: string;
                    os_version?: string;
                    build_version?: string;
                    target_local_time?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    updateDetail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
                update_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    startPreflight: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                    /** Format: uuid */
                    request_id?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    readPreflight: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
                preflight_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    confirmPreflight: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
                preflight_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    serial_number?: string;
                    confirmed?: boolean;
                    activation_lock?: {
                        source?: string;
                        status?: string;
                    } & {
                        [key: string]: unknown;
                    };
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    recoveryExecution: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
                preflight_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    executeRecovery: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
                preflight_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                    serial_number?: string;
                    execute?: boolean;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    verifyRecovery: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
                preflight_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                    serial_number?: string;
                    confirmed?: boolean;
                    source?: string;
                    reference?: string;
                    expected_generation?: number;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    lookupActivationLock: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
                preflight_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    resolveActivationLock: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
                preflight_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                    serial_number?: string;
                    resolve?: boolean;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    getLapsPolicy: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    updateLapsPolicy: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    interval_days?: number;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    getLaps: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    revealLaps: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    getFileVault: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    collectFileVault: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    getBypassCode: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    collectBypassCode: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    revealBypassCode: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    rotateLaps: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    exportFileVault: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                    /** Format: uuid */
                    command_id?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    verifyFileVault: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    enrollment_id?: string;
                    /** Format: uuid */
                    command_id?: string;
                    verified?: boolean;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    fileVaultPolicy: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    rotateFileVault: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                device_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    action: "prepare" | "enable" | "disable" | "resolve";
                    /** Format: uuid */
                    enrollment_id?: string;
                    serial_number?: string;
                    confirmed?: boolean;
                    /** Format: uuid */
                    command_id?: string;
                    interval_days?: number;
                    /** Format: uuid */
                    account_guid?: string;
                    unlock_user_confirmed?: boolean;
                    certificate_der?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    organizationProfiles: {
        parameters: {
            query?: {
                cursor?: string;
                version_id?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    publishProfiles: {
        parameters: {
            query: {
                name: string;
                version: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/x-apple-aspen-config": Blob | ArrayBuffer | Uint8Array;
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    organizationPackages: {
        parameters: {
            query?: {
                cursor?: string;
                version_id?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    publishPackages: {
        parameters: {
            query: {
                name: string;
            };
            header?: {
                "X-Llvik-Package-Proof"?: string;
            };
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/octet-stream": Blob | ArrayBuffer | Uint8Array;
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    organizationDeployments: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    submitDeployment: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    version_id: string;
                    target: ({
                        device_ids: string[];
                    } & {
                        [key: string]: unknown;
                    }) | ({
                        /** Format: uuid */
                        device_group_id: string;
                    } & {
                        [key: string]: unknown;
                    });
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        deployment_id: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    organizationDeployment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                deployment_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    deploymentResults: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
                deployment_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    appleSettings: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    prepareAde: {
        parameters: {
            query?: {
                rotate?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    importAdeToken: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                exchange_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/pkcs7-mime": Blob | ArrayBuffer | Uint8Array;
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    adeProfiles: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    createAdeProfile: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                profile_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name?: string;
                    managed_admin?: unknown;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    assignAdeProfile: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                profile_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    serial_numbers?: string[];
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    apnsState: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    downloadCsr: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/octet-stream": Blob;
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    submitCsr: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/octet-stream": Blob | ArrayBuffer | Uint8Array;
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    attachCertificate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/octet-stream": Blob | ArrayBuffer | Uint8Array;
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    importCertificate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/octet-stream": Blob | ArrayBuffer | Uint8Array;
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    importPair: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/octet-stream": Blob | ArrayBuffer | Uint8Array;
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    importP12: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/octet-stream": Blob | ArrayBuffer | Uint8Array;
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    appleBusinessStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    manageAppleBusiness: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    action: "status" | "connect" | "disconnect" | "devices" | "servers" | "audit" | "webhooks" | "subscribe" | "webhook" | "pause" | "resume" | "unsubscribe" | "deliveries" | "ping" | "retry" | "device" | "server" | "serials" | "care" | "lock" | "assigned" | "activity" | "assign" | "unassign" | "migrate" | "reschedule" | "cancelMigration";
                    id?: string;
                    server?: string;
                    deadline?: string;
                    cursor?: string;
                    start?: string;
                    end?: string;
                    clientId?: string;
                    keyId?: string;
                    privateKeyPem?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    members: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    saveMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    subject?: string;
                    role?: string;
                    group_ids?: string[];
                    can_recover?: boolean;
                    can_view_bypass_code?: boolean;
                    can_view_laps?: boolean;
                    can_rotate_laps?: boolean;
                    create_only?: boolean;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    member: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                member_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    removeMember: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                member_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    groups: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    createGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name?: string;
                    device_ids?: string[];
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    group: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                group_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    updateGroup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                group_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name?: string;
                    device_ids?: string[];
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    organizationAudit: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    serviceAccounts: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    createServiceAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    scopes: ("devices:read" | "releases:read" | "deployments:write" | "deployments:read" | "inventory:read" | "inventory:refresh" | "mac:manage" | "credentials:manage" | "recovery:manage" | "updates:manage" | "releases:manage" | "deployments:manage" | "blueprints:manage" | "operations:manage" | "apple:manage" | "webhooks:manage" | "logs:read" | "organization:admin")[];
                    group_ids?: string[];
                    /** Format: date-time */
                    expires_at?: string | null;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        token: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    serviceAudit: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    rotateServiceAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                account_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        token: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    revokeServiceAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                account_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    subscriptions: {
        parameters: {
            query?: {
                cursor?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        subscriptions: ({
                            /** Format: uuid */
                            id: string;
                            endpoint: string;
                            group_id: string | null;
                            event_types: string[];
                            created_at: string;
                            challenge_expires_at: string | null;
                            verified_at: string | null;
                            disabled_at: string | null;
                        } & {
                            [key: string]: unknown;
                        })[];
                        groups: ({
                            /** Format: uuid */
                            id: string;
                            name: string;
                        } & {
                            [key: string]: unknown;
                        })[];
                        next_cursor: string | null;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    createSubscription: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    endpoint: string;
                    event_types: ("device.enrolled" | "deployment.finished" | "alert.opened" | "alert.resolved")[];
                    /** Format: uuid */
                    group_id?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** Format: uuid */
                        id: string;
                        challenge: string;
                        signing_secret: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    verifySubscription: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                subscription_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        verified: boolean;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    disableSubscription: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
                subscription_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    apiLogs: {
        parameters: {
            query?: {
                cursor?: string;
                search?: string;
                status?: string;
                method?: string;
                source?: string;
                since?: string;
                until?: string;
            };
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: ({
                            /** Format: uuid */
                            request_id: string;
                            method: string;
                            operation: string;
                            route: string | null;
                            resource_id: string | null;
                            actor_id: string | null;
                            account_id: string | null;
                            account_name: string | null;
                            status: number | null;
                            duration_ms: number | null;
                            occurred_at: string;
                            /** @enum {string} */
                            source: "studio" | "service";
                        } & {
                            [key: string]: unknown;
                        })[];
                        next_cursor: string | null;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    apiCatalog: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                organization_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 操作成功或已受理。异步任务须继续查询执行结果。 */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        items: ({
                            method: string;
                            path: string;
                            operation: string;
                            name: string;
                            scope: string;
                            actions?: string;
                            note?: string;
                            legacy?: boolean;
                            header?: string;
                            query?: string;
                            media?: string;
                            body?: {
                                [key: string]: unknown;
                            };
                            examples?: {
                                [key: string]: unknown;
                            }[];
                        } & {
                            [key: string]: unknown;
                        })[];
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description 请求失败，使用响应头 X-Request-ID 查询日志。 */
            default: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        /** Format: uuid */
                        request_id?: string;
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
        };
    };
    onDeviceEnrolled: {
        parameters: {
            query?: never;
            header: {
                "X-Llvik-Signature": components["parameters"]["WebhookSignature"];
                "X-Llvik-Timestamp": components["parameters"]["WebhookTimestamp"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Event"] & {
                    /** @constant */
                    type?: "device.enrolled";
                    /** @constant */
                    status?: "managed";
                };
            };
        };
        responses: {
            /** @description 订阅方已接收，事件重投沿用原 event_id */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    onDeploymentFinished: {
        parameters: {
            query?: never;
            header: {
                "X-Llvik-Signature": components["parameters"]["WebhookSignature"];
                "X-Llvik-Timestamp": components["parameters"]["WebhookTimestamp"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Event"] & {
                    /** @constant */
                    type?: "deployment.finished";
                    /** @constant */
                    status?: "finished";
                    summary: components["schemas"]["DeploymentSummary"];
                };
            };
        };
        responses: {
            /** @description 订阅方已接收，事件重投沿用原 event_id */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    onAlertOpened: {
        parameters: {
            query?: never;
            header: {
                "X-Llvik-Signature": components["parameters"]["WebhookSignature"];
                "X-Llvik-Timestamp": components["parameters"]["WebhookTimestamp"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Event"] & {
                    alert_id: components["schemas"]["Id"];
                    rule_id: components["schemas"]["Id"];
                    /** @enum {string} */
                    condition: "offline" | "channel" | "unmanaged" | "policy" | "failure";
                    /** @constant */
                    type?: "alert.opened";
                    /** @constant */
                    status?: "open";
                };
            };
        };
        responses: {
            /** @description 订阅方已接收，事件重投沿用原 event_id */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    onAlertResolved: {
        parameters: {
            query?: never;
            header: {
                "X-Llvik-Signature": components["parameters"]["WebhookSignature"];
                "X-Llvik-Timestamp": components["parameters"]["WebhookTimestamp"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Event"] & {
                    alert_id: components["schemas"]["Id"];
                    rule_id: components["schemas"]["Id"];
                    /** @enum {string} */
                    condition: "offline" | "channel" | "unmanaged" | "policy" | "failure";
                    /** @constant */
                    type?: "alert.resolved";
                    /** @constant */
                    status?: "resolved";
                };
            };
        };
        responses: {
            /** @description 订阅方已接收，事件重投沿用原 event_id */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
