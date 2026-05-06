<template>
  <div class="personnel">
    <div class="shopcart">
      <shop-cart ref="cart" />
    </div>
    <div class="personnelList">
      <el-row>
        <el-form ref="personnelForm" :model="personnelForm" :inline="true" :class="{'transitFont':transitPlatform}">
          <el-form-item label="所属劳务公司" prop="labourId">
            <el-select v-model="personnelForm.labourId" placeholder="请选择所属劳务公司" class="w170">
              <el-option v-for="(labI,k) in labourList" :key="k+'labourList'" :label="labI.corpName" :value="labI.labourId" />
            </el-select>
          </el-form-item>
          <el-form-item label="班组" prop="teamIdLists">
            <el-cascader v-model="personnelForm.teamIdLists" placeholder="请选择班组" :options="tempAddGrounp" :props="tempAddProps" @change="chooseWorkerType('serch')" />
          </el-form-item>
          <el-form-item label="姓名" prop="name">
            <el-input v-model="personnelForm.name" placeholder="请输入姓名" class="w80" />
          </el-form-item>
          <el-form-item label="手机号" prop="phone">
            <el-input v-model="personnelForm.phone" placeholder="请输入手机号" class="w100" />
          </el-form-item>
          <el-form-item label="工种" prop="workType">
            <el-select v-model="personnelForm.workType" placeholder="请选择工种" class="w150">
              <el-option v-for="(workI,k) in workerType" :key="k+'workType'" :label="workI.intro" :value="workI.code" />
            </el-select>
          </el-form-item>
          <el-form-item v-if="platform===101" label="上报状态" prop="status" class="w180">
            <el-select v-model="personnelForm.status" placeholder="请选择上报状态" class="w115">
              <el-option v-for="(appI,k) in appearStatus" :key="k+'appearStatus'" :label="appI.intro" :value="appI.code" />
            </el-select>
          </el-form-item>
          <el-form-item label="人员状态" prop="staffStatus">
            <el-select v-model="personnelForm.staffStatus" placeholder="请选择人员状态" class="w115">
              <el-option v-for="(staI,k) in staffStatus" :key="k+'staffStatus'" :label="staI.intro" :value="staI.code" />
            </el-select>
          </el-form-item>
          <el-form-item v-if="platform===101" label="是否同步" prop="reportingSystemStatus">
            <el-select v-model="personnelForm.reportingSystemStatus" placeholder="请选择是否同步" class="w115">
              <el-option v-for="(workTI,k) in personnelStatus" :key="k+'personnelStatus'" :label="workTI.intro" :value="workTI.code" />
            </el-select>
          </el-form-item>
          <el-form-item label="员工类型" prop="type" class="w180">
            <el-select v-model="personnelForm.type" placeholder="请选择员工类型" class="w115">
              <el-option v-for="(staI,k) in staffType" :key="k+'staffType'" :label="staI.intro" :value="staI.code" />
            </el-select>
          </el-form-item>
          <el-form-item label="人员信息" prop="infoNullTypes">
            <el-select v-model="personnelForm.infoNullTypes" class="infoNullTypes" collapse-tags multiple placeholder="请选择人员信息">
              <el-option v-for="(infI,k) in infoNullTypes" :key="k+'infoNullTypes'" :label="infI.intro" :value="infI.code" />
            </el-select>
          </el-form-item>
          <el-form-item label="授权状态" prop="staffAuthorizationStatus" class="w180">
            <el-select v-model="personnelForm.staffAuthorizationStatus" placeholder="请选择授权状态" class="w115">
              <el-option v-for="(staAuI,k) in staffAuthorizationStatus" :key="k+'staffAuthorizationStatus'" :label="staAuI.intro" :value="staAuI.code" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="small" class=" but-search but" @click="search">
              <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" /><span>查询</span>
            </el-button>
            <el-button size="small" class=" but-reset but" @click="reset('personnelForm')">
              <svg-icon icon-class="reset" class="mr5" font-size="16px" /><span>重置</span>
            </el-button>
          </el-form-item>
        </el-form>
      </el-row>
      <el-row class="mt10">
        <div class="dis-flex-bet">
          <div class="text-l">
            <el-button v-if="navBarProjectList.edit===101" type="primary" class=" but-search but" size="small" @click="addPersonnel()">
              <svg-icon icon-class="tianjia1" class="mr5" font-size="16px" /><span>新增人员</span>
            </el-button>
            <!-- <el-button type="primary" size="small" class=" but-search but" @click="batchAutonym('batchAutonym')">
              <svg-icon icon-class="shangbao" font-size="16px" class="mr5" />
              实名制信息上报
            </el-button> -->
            <el-button v-if="navBarProjectList.edit===101" type="primary" size="small" class="but-reset but" @click="batchDeparture('batchDeparture')">
              <svg-icon icon-class="lichangqiantui" font-size="16px" class="mr5" /><span>批量退场</span>
            </el-button>
            <span :class="{noDrop:authDisabled}">
              <el-button type="primary" size="small" :class="{poiNone:authDisabled}" class="ml10 mr10 but-reset but" @click="batchAuthorization('authDisabled')">
                <svg-icon icon-class="shouquan" font-size="16px" class="mr5" />人员授权同步 <span v-if="authDisabled">{{ time }}s</span>
              </el-button>
            </span>
            <!-- 12.1 需求新增 -->
            <el-button v-if="userInfo.username==='admin'" type="primary" size="small" class="but-reset but" @click="personnelImport()">
              <svg-icon icon-class="daoru1" font-size="16px" class="mr5" /><span>人员导入</span>
            </el-button>
            <!-- 0620 需求 去掉-->
            <!-- <el-button v-if="navBarProjectList.edit===101" type="primary" size="small" class="but-reset but" @click="batchMandate('batchMandate')">
              <svg-icon icon-class="shouquan" font-size="16px" class="mr5" /><span>批量授权考勤设备</span>
            </el-button> -->
            <!-- 0620 需求 去掉-->
            <!-- <el-button v-if="navBarProjectList.edit===101" type="primary" size="small" class="but-reset but" @click="batchDeploy('batchDeploy')">
              <svg-icon icon-class="piliangdinghuo" font-size="16px" class="mr5" /><span>批量调配</span>
            </el-button> -->
            <el-button v-if="platform===101 || platform===102" type="primary" size="small" class="but-reset but" @click="accordOffSide()">
              <svg-icon icon-class="lichang" font-size="16px" class="mr5" /><span>无考勤自动离场</span>
            </el-button>
            <!-- 1008 需求新增 当后台项目配置了选择了第三方系统时展示-->
            <span v-if="navBarProjectList.thirdAppId" :class="{noDrop:systemSyncDisabled}">
              <el-button type="primary" size="small" :class="{poiNone:systemSyncDisabled}" class="ml10 mr10 but-reset but" @click="batchAuthorization('systemSync')">
                <svg-icon icon-class="shouquan" font-size="16px" class="mr5" />第三方系统同步 <span v-if="systemSyncDisabled">{{ time }}s</span>
              </el-button>
            </span>
            <el-button type="primary" size="small" :loading="exportLoading" class="but-reset but" @click="exportAffirm()">
              <svg-icon icon-class="daochu" font-size="16px" class="mr5" /><span>导出人员信息</span>
            </el-button>
          </div>
          <div class="text-r" />
        </div>

      </el-row>
      <table-list ref="table" class="mt10" api="/api/home/user/staff/list" :page-size="20" :search-param="personnelForm" :keep-alive="true" :project-id="true" @section-change="sectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column :label="'姓名'">
          <template slot-scope="scope">
            {{ scope.row.name }}
          </template>
        </el-table-column>
        <el-table-column :label="'照片'" width="130">
          <template slot-scope="scope">
            <span v-if="scope.row.image">
              <el-image :src="scope.row.image" fit="cover" class="person-pic my-cursor wh50" :preview-src-list="srcList" @click="showPic(scope.row.image)" />
            </span>
            <span v-else>暂未上传</span>
          </template>
        </el-table-column>
        <!-- <el-table-column :label="'所属项目'" width="150">
          <template slot-scope="scope">
            {{ scope.row.projectName }}
          </template>
        </el-table-column> -->
        <el-table-column :label="'劳务公司'">
          <template slot-scope="scope">
            <span class="no-warp"> {{ scope.row.labourCropName }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="'劳务班组'">
          <template slot-scope="scope">
            {{ scope.row.teamName }}
          </template>
        </el-table-column>
        <el-table-column :label="'员工类型'" width="120">
          <template slot-scope="scope">
            {{ scope.row.StaffTypeIntro }}
          </template>
        </el-table-column>
        <el-table-column :label="'工种'" width="120">
          <template slot-scope="scope">
            {{ scope.row.workTypeIntro }}
          </template>
        </el-table-column>
        <!-- 0707版本隐藏 -->
        <!-- <el-table-column :label="'人员状态'" width="120">
          <template slot-scope="scope">
            {{ scope.row.StaffStatusIntro }}
          </template>
        </el-table-column> -->
        <el-table-column :label="'进退场日期'" width="110">
          <template slot-scope="scope">
            <p class="no-margin">{{ scope.row.entryTime | parseTime('{y}-{m}-{d}','-') }}</p>
            <p class="no-margin">{{ scope.row.exitTime | parseTime('{y}-{m}-{d}') }}</p>
          </template>
        </el-table-column>
        <el-table-column v-if="platform===101" :label="'是否同步'">
          <template slot-scope="scope">
            {{ scope.row.RealNameReportingSystemStatusIntro }}
          </template>
        </el-table-column>
        <el-table-column v-if="platform===101" :label="'实名制上报状态'">
          <template slot-scope="scope">
            <!-- 不上报 至空 -->
            {{ scope.row.reportingSystemStatus===102?'-':scope.row.ReportRecordStatusIntro }}
          </template>
        </el-table-column>
        <el-table-column :label="'授权状态'" width="120">
          <template slot-scope="scope">
            <span class="authStatus" @click="authShowStatus(scope.row)">{{ scope.row.StaffAuthorizationStatusIntro }}</span>
          </template>
        </el-table-column>
        <el-table-column :label="'操作'" width="160">
          <template slot-scope="scope">
            <div class="just_warp">
              <!-- <span class="opr-btn" :class="{poiNone:scope.row.staffStatus===102?true:false}" @click="entranceManage(scope.row)">门禁卡管理</span> -->
              <!-- <span class="opr-btn" :class="{poiNone:scope.row.staffStatus===102?true:false}" @click="pictureGather(scope.row)">照片采集 </span> -->
              <!-- 0620 需求 去掉-->
              <!-- <span v-if="navBarProjectList.edit===101" class="opr-btn btn-accredit" :class="{poiNone:scope.row.staffStatus===102?true:false}" @click="batchMandate('mandate',scope.row)">授权</span> -->
              <!-- 只有在职且是正式工能编辑 -->
              <!-- <span class="opr-btn btn-edit" :class="{poiNone: scope.row.reportingSystemStatus ===102?true:false}" @click="batchAutonym('autonym',scope.row)">上报实名信息</span> -->
              <span class="opr-btn btn-edit mb8" @click="detail(scope.row,'detail')">详情</span>
              <span v-if="navBarProjectList.edit===101" class="opr-btn btn-edit mb8" :class="{poiNone : scope.row.staffStatus === 102 ? true :false}" @click="detail(scope.row,'edit')">编辑</span>
              <span v-if="navBarProjectList.edit===101" class="opr-btn btn-delete mb8" :class="{poiNone: scope.row.staffStatus === 102 ? true :false}" @click="batchDeploy('Deploy',scope.row)">调配</span>
              <span v-if="navBarProjectList.edit===101" class="opr-btn mb8 mr8" :class="scope.row.staffStatus===102?'btn-accredit':'btn-leave'" @click="batchDeparture('Departure',scope.row)">{{ scope.row.staffStatus===102?'进场':'退场' }}</span>
            </div>
          </template>
        </el-table-column>
      </table-list>
      <el-dialog v-if="personnelShow" width="70%" :title="personnelTitle" :before-close="personnelAddClose" style="height:1080px" class="trans_origin trans_tionEi personnelAddForm" :close-on-click-modal="false" :visible.sync="personnelShow">
        <el-row>
          <el-form ref="personnelAddForm" :rules="personnelTitle!=='员工详情'?personnelAddFormRules:emptyRules" :model="personnelAddForm" label-width="100px">
            <el-tabs v-model="AddPersonName" class="tabs_perbox" @tab-click="handleClick">
              <el-tab-pane label="人员信息" name="person">
                <el-row class="mb20 pb20 borBot">
                  <el-col :span="12">
                    <p class="personnelAddForm_title">身份证基本信息</p>
                    <el-row class="flex backF4">
                      <el-col :span="personnelTitle==='员工详情'?24:16" class="backFF">
                        <el-col :offset="0" :span="22">
                          <el-form-item label="姓名" prop="name">
                            <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.name" placeholder="请输入姓名">
                              <el-button slot="append" icon="el-icon-search" class="search_btn" @click="checkPerson(personnelAddForm.name)">人员库</el-button>
                            </el-input>
                            <span v-else class="Add_content">{{ personnelAddForm.name }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :offset="0" :span="22">
                          <el-form-item label="性别" prop="sexType">
                            <el-radio-group v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.sexType">
                              <el-radio v-for="(sexI,k) in sexTypeList" :key="k+'sexTypeList'" :label="sexI.code">{{ sexI.intro }}</el-radio>
                            </el-radio-group>
                            <span v-else class="Add_content">{{ personnelAddForm.sexTypeIntro }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :offset="0" :span="22">
                          <el-form-item label="民族" prop="nation">
                            <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.nation" placeholder="请选择民族">
                              <el-option v-for="(natI,k) in nationList" :key="k+'cultureLevelType'" :label="natI.intro" :value="natI.code" />
                            </el-select>
                            <span v-else class="Add_content">{{ personnelAddForm.nationIntro }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :offset="0" :span="22">
                          <el-form-item label="出生日期" prop="birthday">
                            <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.birthday" :picker-options="expireTimeOption" value-format="yyyyMMdd" type="date" placeholder="请选择日期" />
                            <span v-else class="Add_content">{{ personnelAddForm.birthday?personnelAddForm.birthday.substring(0,4)+'-'+personnelAddForm.birthday.substring(4,6)+'-'+personnelAddForm.birthday.substring(6,8):'' }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :offset="0" :span="22">
                          <el-form-item label="身份证号" prop="idCardNumber">
                            <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.idCardNumber" v-Alphabet maxlength="18" :disabled="personnelTitle==='编辑员工' && !!editEmptyVerify.idCardNumber" placeholder="请输入身份证号" />
                            <span v-else class="Add_content">{{ personnelAddForm.idCardNumber }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :offset="0" :span="22">
                          <el-form-item label="身份证住址" prop="address">
                            <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.address" placeholder="请输入家庭住址" />
                            <span v-else class="Add_content">{{ personnelAddForm.address }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :offset="0" :span="22">
                          <el-form-item label="签发机关" prop="grantOrg">
                            <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.grantOrg" placeholder="请输入发证机关" />
                            <span v-else class="Add_content">{{ personnelAddForm.grantOrg }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col v-if="personnelTitle==='员工详情'" :offset="0" :span="22">
                          <el-form-item label="有效期" prop="">
                            <span class="Add_content">
                              {{ personnelAddForm.idCardStartTime?personnelAddForm.idCardStartTime.substring(0,4)+'-'+personnelAddForm.idCardStartTime.substring(4,6)+'-'+personnelAddForm.idCardStartTime.substring(6,8):'' }} 至 {{ (personnelAddForm.idCardEndTime && personnelAddForm.idCardEndTime.length===2)?personnelAddForm.idCardEndTime:personnelAddForm.idCardEndTime?personnelAddForm.idCardEndTime.substring(0,4)+('-'+personnelAddForm.idCardEndTime.substring(4,6))+('-'+personnelAddForm.idCardEndTime.substring(6,8)):'' }}
                            </span>
                          </el-form-item>
                        </el-col>
                        <el-col v-if="personnelTitle!=='员工详情'" :offset="0" :span="22">
                          <el-form-item :label-width="'115px'" label="身份证起始日期" prop="idCardStartTime">
                            <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.idCardStartTime" type="date" :clearable="false" value-format="yyyyMMdd" placeholder="选择身份证起始日期" />
                            <span v-else class="Add_content">{{ personnelAddForm.idCardStartTime?personnelAddForm.idCardStartTime.substring(0,4)+'-'+personnelAddForm.idCardStartTime.substring(4,6)+'-'+personnelAddForm.idCardStartTime.substring(6,8):'' }} </span>
                          </el-form-item>
                        </el-col>
                        <el-col v-if="personnelTitle!=='员工详情'" :offset="0" :span="18" class="mr5">
                          <el-form-item :label-width="'115px'" label="身份证截止日期" prop="idCardEndTime">
                            <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.idCardEndTime" type="date" :clearable="false" value-format="yyyyMMdd" placeholder="截至日期" @change="idCardTimeChange" />
                            <span v-else class="Add_content">{{ (personnelAddForm.idCardEndTime && personnelAddForm.idCardEndTime.length===2)?personnelAddForm.idCardEndTime:personnelAddForm.idCardEndTime?personnelAddForm.idCardEndTime.substring(0,4)+('-'+personnelAddForm.idCardEndTime.substring(4,6))+('-'+personnelAddForm.idCardEndTime.substring(6,8)):'' }}</span>
                          </el-form-item>
                        </el-col>
                        <el-col :offset="0" :span="4">
                          <el-button v-if="personnelTitle!=='员工详情'" size="mini" type="primary" class="date_but" :class="LongTermTime?'checkDate_but':''" @click="chcekLongTerm">长期</el-button>
                        </el-col>
                      </el-col>
                      <el-col v-if="personnelTitle!=='员工详情'" :span="8">
                        <div v-if="idCardImgShow" class="idCard_box just_warp">
                          <img :src="availableImg" class="availableImg" alt="">
                          <p class="availableImg_hint">暂无照片</p>
                        </div>
                        <div v-else class="idCard_box just_warp">
                          <img :src="idCard_img" class="idCard_img" alt="">
                        </div>
                        <div class="just_warp">
                          <el-button type="primary" @click="readIdCard">读取</el-button>
                          <el-popover placement="top" trigger="click" confirm-button-text="好的" cancel-button-text="不用了">
                            <div class="reload_popover">
                              <h4 class="popover_title">常见问题排查</h4>
                              <p>1、系统建议使用IE8、IE9浏览器，如存在异常，请用360浏览器兼容模式访问。</p>
                              <p>2、请检查 读卡设备 是否已连接，开关是否已打开，检查设备电源灯是否点亮，如没有请更换USB插口。</p>
                              <p>3、请检查 设备插件 是否已安装，安装后请重启电脑。<el-button type="primary" @click="plugInDown">插件下载</el-button>
                              </p>
                              <p>4、请检查 居民身份证 是否放置在感应区（已放置的，可拿走重新放置试试）。</p>
                              <p>5、以上步骤仍无法解决，请联系系统管理员。</p>
                            </div>
                            <el-button slot="reference" type="text" class="bor0">身份证无法读取？</el-button>
                          </el-popover>
                          <!-- <el-button type="text" class="bor0">身份证无法读取？</el-button> -->
                        </div>
                      </el-col>
                    </el-row>
                  </el-col>
                  <el-col :span="12">
                    <p v-if="personnelTitle==='员工详情'" class="personnelAddForm_title">照片采集</p>
                    <el-col v-if="personnelTitle==='员工详情'" :span="24" class="backFF">
                      <el-form-item label="身份证照片">
                        <div v-if="!personnelAddForm.idCardPhoto" class="idCard_box mrlr20 just_warp  border_dashed">
                          <img :src="availableImg" class="availableImg" alt="">
                          <p class="availableImg_hint">暂无照片</p>
                        </div>
                        <div v-else class="idCard_box just_warp  border_dashed mt0">
                          <img :src="personnelAddForm.idCardPhoto" class="idCardPhoto" alt="">
                        </div>
                      </el-form-item>

                    </el-col>
                    <p class="personnelAddForm_title">人脸采集</p>
                    <el-row class="flex_left mb8">
                      <el-col v-if="personnelTitle!=='员工详情'" :offset="2">
                        <el-button v-if="collectShow" type="primary" class=" but padd10 miwAt " @click="setImage()"><span>拍照</span></el-button>
                        <!-- <el-button type="primary" class="miwAt" size="mini" @click="getCompetence()">打开摄像头</el-button> -->
                        <el-button v-if="collectShow" type="primary" class="miwAt but-search but" @click="stopNavigator()">关闭摄像头</el-button>
                        <el-button type="primary" size="small" class="but-search but" @click="getCompetence()">
                          <svg-icon icon-class="renliangshibie" font-size="16px" class="mr5" /><span>人脸采集</span>
                        </el-button>
                        <el-button type="primary" size="small" class="but-search but" @click="pictureUpload">
                          <svg-icon icon-class="shangchuanzhaopian" font-size="16px" class="mr5" /><span>照片上传</span>
                        </el-button>
                      </el-col>
                    </el-row>
                    <el-col :span="22" :offset="2">
                      <video v-show="collectShow" id="videoCamera" :width="128" :height="128" autoplay />
                      <canvas id="canvasCamera" style="display: none" :width="videoWidth" :height="videoHeight" />
                    </el-col>

                    <el-col :offset="2" :span="22">
                      <el-form-item label="" prop="images" label-width="0">
                        <div class="dis-flex-warp">
                          <el-image v-if=" personnelTitle!=='员工详情'" style="width: 128px; height: 128px;margin:0 8px 8px 0" :src="ExampleUrl" fit="cover" />
                          <upload v-if="personnelShow && personnelTitle!=='员工详情'" ref="upload" :size="2" :list.sync="personnelAddForm.images" :limit="3" :multiple="true" />
                          <div v-for="(imageI,j) in personnelAddForm.images" v-else :key="j+'imageI'" class="img_inlineBlock">
                            <el-image style="width: 128px; height: 128px" :src="imageI.url" fit="cover" :preview-src-list="personnelAddForm.imagesList" />
                          </div>
                        </div>
                      </el-form-item>
                      <el-button v-if="personnelTitle!=='员工详情'" type="text" class="bor0" @click="humanExplain">点击查看具体规范说明</el-button>
                    </el-col>
                  </el-col>
                </el-row>
                <el-row class="mb20 pb20 borBot">
                  <p class="personnelAddForm_title">人员基本信息</p>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="手机号" prop="phone">
                      <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.phone" maxlength="11" placeholder="请输入11位手机号" @keyup.native="personnelAddForm.phone=figure(personnelAddForm.phone)" />
                      <span v-else class="Add_content">{{ personnelAddForm.phone }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="政治面貌" prop="politicsType">
                      <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.politicsType" placeholder="请选择政治面貌">
                        <el-option v-for="(polI,k) in politicsType" :key="k+'politicsType'" :label="polI.intro" :value="polI.code" />
                      </el-select>
                      <span v-else class="Add_content">{{ personnelAddForm.politicsTypeIntro }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="籍贯" prop="place">
                      <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.place" placeholder="请输入籍贯" @keyup.native="personnelAddForm.place=characters(personnelAddForm.place)" />
                      <span v-else class="Add_content">{{ personnelAddForm.place }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="文化程度" prop="cultureLevelType">
                      <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.cultureLevelType" placeholder="请选择文化程度">
                        <el-option v-for="(culI,k) in cultureLevelType" :key="k+'cultureLevelType'" :label="culI.intro" :value="culI.code" />
                      </el-select>
                      <span v-else class="Add_content">{{ personnelAddForm.cultureLevelTypeIntro }}</span>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row class="mb20 pb20 ">
                  <p class="personnelAddForm_title">岗位信息</p>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="工人类型" prop="workRole">
                      <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.workRole" placeholder="请选择工人类型" @change="changeWorkType">
                        <el-option v-for="(worI,j) in workRole" :key="j+'workRole'" :label="worI.intro" :value="worI.code" />
                      </el-select>
                      <span v-else class="Add_content">{{ personnelAddForm.workRoleIntro }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="班组" prop="teamId">
                      <!-- :disabled="personnelTitle=='编辑员工' && personnelAddForm.editStatus===101" -->
                      <el-cascader v-if="personnelTitle!=='员工详情'" :key="keyPersonProps+'labourId'" v-model="personnelAddForm.labourId" :disabled="personnelTitle=='编辑员工' && !!editEmptyVerify.labourId" placeholder="请选择班组" :options="tempAddGrounp" :props="tempAddProps" @change="chooseWorkerType('labourId')" />
                      <span v-else class="Add_content">{{ personnelAddForm.labourCropName +'/'+personnelAddForm.teamName }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="人员工种" prop="workType">
                      <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.workType" placeholder="请选择工种">
                        <el-option v-for="(worTI,j) in workerType" :key="j+'workerTypeTwo'" :label="worTI.intro" :value="worTI.code" />
                      </el-select>
                      <span v-else class="Add_content">{{ personnelAddForm.workTypeIntro }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="员工类型" prop="type">
                      <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.type" placeholder="请选择员工类型">
                        <el-option v-for="(staI,k) in staffType" :key="k+'staffTypeTwo'" :label="staI.intro" :value="staI.code" />
                      </el-select>
                      <span v-else class="Add_content">{{ personnelAddForm.StaffTypeIntro }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="入场时间" prop="entryTime">
                      <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.entryTime" :disabled="personnelTitle==='编辑员工' && !!editEmptyVerify.entryTime" value-format="timestamp" type="date" placeholder="请选择日期" />
                      <span v-else class="Add_content">{{ personnelAddForm.entryTime | parseTime('{y}-{m}-{d}') }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="施工分项" prop="constructionSubentry">
                      <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.constructionSubentry" v-trim placeholder="请输入施工分项" />
                      <span v-else class="Add_content">{{ personnelAddForm.constructionSubentry }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="三级教育" prop="tertiaryEducation">
                      <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.tertiaryEducation" value-format="timestamp" type="date" placeholder="请选择三级教育日期" />
                      <span v-else class="Add_content">{{ personnelAddForm.tertiaryEducation | parseTime('{y}-{m}-{d}') }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="24">
                    <el-form-item label="是否同步" prop="reportingSystemStatus" label-width="100px">
                      <el-radio-group v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.reportingSystemStatus" :disabled="personnelTitle==='编辑员工'">
                        <el-radio :label="101">是</el-radio>
                        <el-radio :label="102">否</el-radio>
                      </el-radio-group>
                      <span v-else class="Add_content">{{ personnelAddForm.RealNameReportingSystemStatusIntro }}</span>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-tab-pane>
              <el-tab-pane label="合同信息" name="contract">
                <el-row class="mb20">
                  <p class="personnelAddForm_title">合同信息</p>
                  <el-col :offset="3" :span="8">
                    <el-col :offset="3" :span="24">
                      <el-form-item label-width="120px" label="签订状态" prop="contract.contractStatus">
                        <el-radio-group v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.contract.contractStatus">
                          <el-radio :label="101">已签订</el-radio>
                          <el-radio :label="102">未签订</el-radio>
                        </el-radio-group>
                        <span v-else class="Add_content">{{ personnelAddForm.contract.ContractStatusIntro }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="3" :span="24">
                      <el-form-item label-width="120px" label="合同编号" prop="contract.contractNumber">
                        <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.contract.contractNumber" v-trim placeholder="请输入合同编号" />
                        <span v-else class="Add_content">{{ personnelAddForm.contract.contractNumber }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="3" :span="24">
                      <el-form-item label-width="120px" label="合同期限类型" prop="contract.contractPeriodType">
                        <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.contract.contractPeriodType" placeholder="请选择合同期限类型">
                          <el-option v-for="(conI,j) in contractPeriodType" :key="j+'contractPeriodType'" :label="conI.intro" :value="conI.code" />
                        </el-select>
                        <span v-else class="Add_content">{{ personnelAddForm.contract.contractPeriodTypeIntro }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="3" :span="24">
                      <!-- {{ personnelAddForm.contract.contractTime }} -->
                      <el-form-item label-width="120px" label="合同有效期" prop="contractTime">
                        <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.contract.contractTime" type="daterange" :clearable="false" value-format="timestamp" :default-time="['00:00:00', '23:59:59']" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" @change="contractTimeChange" />
                        <span v-else class="Add_content">{{ personnelAddForm.contract.contractStartTime | parseTime('{y}-{m}-{d}') }} - {{ personnelAddForm.contract.contractEndTime | parseTime('{y}-{m}-{d}') }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="3" :span="24">
                      <el-form-item label="工资核定方式" prop="salaryMethod" label-width="120px">
                        <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.contract.salaryMethod" placeholder="请选择核定方式">
                          <el-option v-for="(salI,j) in salaryMethodList" :key="j+'salaryMethodList'" :label="salI.intro" :value="salI.code" />
                        </el-select>
                        <span v-else class="Add_content">{{ personnelAddForm.contract.salaryMethodIntro }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="3" :span="24">
                      <el-form-item label="发薪日" prop="contract.payDay" label-width="120px">
                        <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.contract.payDay" placeholder="请选择发薪日">
                          <el-option v-for="(payI,j) in $enums.payDayList" :key="j+'payDayList'" :label="payI.label+'日'" :value="payI.value" />
                        </el-select>
                        <span v-else class="Add_content">{{ personnelAddForm.contract.payDay }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="3" :span="24">
                      <el-form-item label="工资核定标准(元)" prop="contract.approvedStandard" label-width="120px">
                        <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.contract.approvedStandard" v-limitPositive="2" placeholder="请输入工资核定标准" />
                        <span v-else class="Add_content">{{ personnelAddForm.contract.approvedStandard }}</span>
                      </el-form-item>
                    </el-col>
                  </el-col>
                </el-row>
              </el-tab-pane>
              <el-tab-pane label="技能证书" name="skill">
                <el-row class="mb20 pb20 ">
                  <p class="personnelAddForm_title">技能证书</p>
                  <!-- <div v-for="(skillI, k) in personnelAddForm.certificates" :key="k+'certificates'"> -->
                  <el-col :offset="0" :span="8">
                    <el-col :offset="0" :span="24">
                      <el-form-item label="技能等级" prop="certificate.skillLevel">
                        <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.certificate.skillLevel" placeholder="请选择技能等级">
                          <el-option v-for="(skiI,j) in skillLevelType" :key="j+'skillLevelType'" :label="skiI.intro" :value="skiI.code" />
                        </el-select>
                        <span v-else class="Add_content">{{ personnelAddForm.certificate.skillLevelIntro }}</span>
                      </el-form-item>
                    </el-col>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-col :offset="0" :span="24">
                      <el-form-item label="技能证书" prop="certificate.skillCertificate">
                        <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.certificate.skillCertificate" placeholder="请选择技能证书">
                          <el-option v-for="(skiCI,j) in skillCertificateList" :key="j+'skillCertificateList'" :label="skiCI.intro" :value="skiCI.code" />
                        </el-select>
                        <span v-else class="Add_content">{{ personnelAddForm.certificate.skillCertificateIntro }}</span>
                      </el-form-item>
                    </el-col>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-col :offset="0" :span="24">
                      <el-form-item label="证书类别" prop="certificate.certificateType">
                        <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.certificate.certificateType" placeholder="请选择证书类别">
                          <el-option v-for="(cerI,j) in certificateTypeList" :key="j+'certificateTypeList'" :label="cerI.intro" :value="cerI.code" />
                        </el-select>
                        <span v-else class="Add_content">{{ personnelAddForm.certificate.certificateTypeIntro }}</span>
                      </el-form-item>
                    </el-col>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="证书编号" prop="certificate.certificateNo">
                      <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.certificate.certificateNo" v-trim placeholder="请输入证书编号" />
                      <span v-else class="Add_content">{{ personnelAddForm.certificate.certificateNo }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="发证日期" prop="certificate.certificateDate">
                      <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.certificate.certificateDate" value-format="timestamp" type="date" placeholder="请选择发证日期" />
                      <span v-else class="Add_content">{{ personnelAddForm.certificate.certificateDate | parseTime('{y}-{m}-{d}') }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="发证机构" prop="certificate.certifyingSuthority">
                      <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.certificate.certifyingSuthority" v-trim placeholder="请输入发证机构" />
                      <span v-else class="Add_content">{{ personnelAddForm.certificate.certifyingSuthority }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="8">
                    <el-form-item label="证书有效期" prop="certificate.certificateIndate">
                      <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.certificate.certificateIndate" value-format="timestamp" type="date" placeholder="请选择证书有效期" />
                      <span v-else class="Add_content">{{ personnelAddForm.certificate.certificateIndate | parseTime('{y}-{m}-{d}') }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :offset="0" :span="24">
                    <el-form-item label-width="100px" label="证书照片" prop="certificatePath">
                      <div class="dis-flex-warp">
                        <el-image v-if=" personnelTitle!=='员工详情'" style="width: 128px; height: 128px;margin:0 8px 8px 0" :src="catePath" fit="cover" />
                        <upload v-if="personnelShow && personnelTitle!=='员工详情'" :url.sync="personnelAddForm.certificate.certificatePath" :limit="1" />
                        <div v-else class="img_inlineBlock">
                          <el-image v-if="!!personnelAddForm.certificate.certificatePath" style="width: 100px; height: 100px" :src="personnelAddForm.certificate.certificatePath" fit="fit" />
                        </div>
                      </div>
                    </el-form-item>
                  </el-col>
                  <!-- </div> -->
                </el-row>
              </el-tab-pane>
              <el-tab-pane label="银行账户" name="bankAccount">
                <el-row>
                  <p class="personnelAddForm_title">银行账户</p>
                  <el-col :offset="3" :span="8">
                    <el-col :offset="3" :span="24">
                      <el-form-item label="开户银行" prop="depositBank">
                        <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.depositBank" v-trim placeholder="请输入开户银行" />
                        <span v-else class="Add_content">{{ personnelAddForm.depositBank }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="3" :span="24">
                      <el-form-item label="银行账号" prop="bankNumber">
                        <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.bankNumber" placeholder="请输入银行账号" @keyup.native="personnelAddForm.bankNumber=figure(personnelAddForm.bankNumber)" />
                        <span v-else class="Add_content">{{ personnelAddForm.bankNumber }}</span>
                      </el-form-item>
                    </el-col>
                  </el-col>
                </el-row>
              </el-tab-pane>
              <el-tab-pane label="健康信息" name="health">
                <el-row>
                  <p class="personnelAddForm_title">身体状况 </p>
                  <el-col :offset="3" :span="8">
                    <el-col :offset="0" :span="24">
                      <el-form-item label="" prop="">
                        <div class="text-r">
                          <el-button type="primary" @click="getphysicalData">获取体检数据</el-button>
                        </div>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="0" :span="24">
                      <el-form-item label="体检日期" prop="healthDate">
                        <el-date-picker v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.healthDate" value-format="timestamp" type="date" placeholder="请选择体检日期" />
                        <span v-else class="Add_content">{{ personnelAddForm.healthDate | parseTime('{y}-{m}-{d}') }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="0" :span="24">
                      <el-form-item label="体检状态" prop="healthStatus">
                        <el-select v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.healthStatus" placeholder="请选择体检状态">
                          <el-option v-for="(heaI,j) in healthStatusList" :key="j+'certificateTypeList'" :label="heaI.intro" :value="heaI.code" />
                        </el-select>
                        <span v-else class="Add_content">{{ personnelAddForm.StaffHealthStatusIntro }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="0" :span="24">
                      <el-form-item label="体温" prop="bodyTemperature">
                        <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.bodyTemperature" v-trim placeholder="请输入体温" @keyup.native="personnelAddForm.bodyTemperature=NumberCheck(personnelAddForm.bodyTemperature)">
                          <span slot="suffix">℃</span>
                        </el-input>
                        <span v-else class="Add_content">{{ personnelAddForm.bodyTemperature }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="0" :span="24">
                      <el-form-item label="舒张压" prop="diastolicPressure">
                        <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.diastolicPressure" v-trim placeholder="请输入舒张压" />
                        <span v-else class="Add_content">{{ personnelAddForm.diastolicPressure }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :offset="0" :span="24">
                      <el-form-item label="收缩压" prop="systolicPressure">
                        <el-input v-if="personnelTitle!=='员工详情'" v-model="personnelAddForm.systolicPressure" v-trim placeholder="请输入收缩压" />
                        <span v-else class="Add_content">{{ personnelAddForm.systolicPressure }}</span>
                      </el-form-item>
                    </el-col>

                  </el-col>
                </el-row>
              </el-tab-pane>
            </el-tabs>

          </el-form>
        </el-row>
        <span v-if="personnelTitle!=='员工详情'" slot="footer">
          <el-button size="small" @click="personnelShow=false">取消</el-button>
          <el-button type="primary" size="small" :loading="butDis" @click="saveAddPer('personnelAddForm')">保存</el-button>
        </span>
      </el-dialog>
      <el-dialog v-if="deployShow" width="40%" :title="deployTitle" :close-on-click-modal="true" :visible.sync="deployShow" style="height:1080px" class="trans_origin trans_tionEi ">
        <el-form v-if="deployTitle.includes('调配')" ref="deployForm" :model="deployForm" :rules="deployFormRules">
          <form-row :label="'共' +deployNum + '人'" />
          <!-- <form-row :label="'调配至'" :alt="'projectId'" :need="deployTitle.includes('调配')? true:false">
            <div slot="con">
              <el-select v-model="deployForm.projectId" disabled filterable placeholder="请选择项目" @change="deployProject('deploy')">
                <el-option v-for="(proI,index) in projectIdList" :key="index" :value="proI.projectId" :label="proI.name" />
              </el-select>
            </div>
          </form-row> -->
          <form-row :label="'请选择班组'" :alt="'dataId'" :need="deployTitle.includes('调配')? true:false">
            <div slot="con">
              <el-cascader :key="keyPersonProps+'dataId'" v-model="deployForm.dataId" placeholder="请选择班组" :options="dataIdTypes" :props="dataIdProps" />
            </div>
          </form-row>
        </el-form>
        <div v-if="deployTitle.includes('调配')" slot="footer" class="cancel">
          <el-button class="cancel" @click="deployShow = false">取消</el-button>
          <el-button type="primary" :loading="butDis" @click="saveDeploy">保存</el-button>
        </div>
      </el-dialog>
      <el-dialog title="提示" :visible.sync="downQRCodeShow" :before-close="qrCodeClose" width="20%" center :append-to-body="true" class="qrCodeDialog">
        <div class="qrcode_down">
          <h4 ref="qrOcde_h4" class="mt10 qrOcde_hint ">扫一扫二维码下载【中天实名制APP】</h4>
          <h4 class="qrOcde_hint ">对劳务工人信息进行录入</h4>
          <el-image v-show="qrCodeImgShow" style="width: 200px; height: 200px" :src="qrCodeImg" fit="cover" />
        </div>
      </el-dialog>
      <el-dialog v-if="exitShow" width="24%" :title="exitTitle" :close-on-click-modal="true" :visible.sync="exitShow" style="height:1080px;padding:0 20px" class="trans_origin trans_tionEi ">
        <div class="footer_cancel">
          <el-form ref="exitAddForm" :rules="exitAddFormRules" :model="exitAddForm" class="exitAddForm">
            <el-form-item label="退场时间" label-width="80px" prop="exitTime">
              <el-date-picker v-model="exitAddForm.exitTime" value-format="timestamp" type="datetime" class="w200" placeholder="选择日期时间" />
            </el-form-item>
          </el-form>
        </div>
        <div slot="footer" class="footer_cancel">
          <el-button class="cancel" @click="exitShow = false">取消</el-button>
          <el-button type="primary" :loading="butDis" @click="saveExit('exitAddForm')">保存</el-button>
        </div>
      </el-dialog>
      <el-dialog title="无考勤自动离场" :visible.sync="accordOffSideShow" width="18%" :append-to-body="true" class="accordOffSideDialog trans_origin trans_tionEi">
        <div class="accordOffSide footer_cancel">
          <el-form ref="accordOffSideForm" :rules="accordOffSideForm" :model="accordOffSideForm" class="accordOffSideForm">
            <el-form-item label-width="0px" class="accord_itemCenter">
              <div class="el-form-item__label floatNone">是否启用无考勤自动临时离场</div>
              <el-radio-group v-model="accordOffSideForm.noSignExit">
                <el-radio :label="1">是</el-radio>
                <el-radio :label="0">否</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="无考勤天数" label-width="85px" :rules="accordOffSideForm.noSignExit==1?[{required:true,message:'请输入考勤天数',trigger:'blur'}]:[{required:false}]">
              <el-input v-model="accordOffSideForm.noSignExitDay" placeholder="请输入天数" class="w80" @keyup.native="accordOffSideForm.noSignExitDay=positiveInteger(accordOffSideForm.noSignExitDay)" /><span class="ml10">天</span>
            </el-form-item>
          </el-form>
        </div>
        <div slot="footer" class="footer_cancel">
          <el-button class="cancel" @click="accordOffSideShow = false">取消</el-button>
          <el-button type="primary" :loading="butDis" @click="saveAccordOffSide">保存</el-button>
        </div>
      </el-dialog>
      <el-dialog v-if="authoriShow" width="25%" title="授权列表" style="height:1080px" class="trans_origin trans_tionEi " :visible.sync="authoriShow">
        <div class="authoriBox">
          <h3 class="authoriBox_title">照片授权详情</h3>
          <el-table :data="authoriList.equipmentPhotos" :cell-style="{textAlign:'center'}" :header-cell-style="{textAlign: 'center'}" stripe style="width: 100%;margin:auto">
            <el-table-column prop="FaceBrandPlatformIntro" label="授权平台" width="120px" />
            <el-table-column prop="address" label="照片授权结果">
              <template slot-scope="scope">
                <div class="authoriBox_images">
                  <div v-for="(photoI,j) in scope.row.photoPlatformRelations" :key="j+'photoI'" class="authoriPhotos">
                    <el-image class="image" :src="photoI.address" fit="contain" />
                    <i v-if="photoI.status===1" class="el-icon-success iconSucc" />
                    <i v-if="photoI.status===0" class="el-icon-warning iconWarn" />
                  </div>
                </div>
              </template>
            </el-table-column>
          </el-table>
          <h3 class="mt10 authoriBox_title ">设备授权详情</h3>
          <el-table :data="authoriList.staffEquipmentAuthorizations" :cell-style="{textAlign:'center'}" :header-cell-style="{textAlign: 'center'}" stripe border style="width: 100%;margin:auto">
            <el-table-column prop="equipmentName" label="设备名称" />
            <el-table-column prop="code" label="设备序列号">
              <template slot-scope="scope">
                <el-popover placement="top-start" trigger="hover" :content=" scope.row.code ">
                  <span slot="reference" class="no-warp">{{ scope.row.code }}</span>
                </el-popover>
                <!-- <span class="no-warp">{{ scope.row.code }}</span> -->
              </template>
            </el-table-column>
            <el-table-column prop="address" label="授权状态">
              <template slot-scope="scope">
                <span v-if="scope.row.status===0" class="colFaild">失败</span>
                <span v-if="scope.row.status===1" class="colSucc">成功</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-dialog>
      <!-- 人员库 -->
      <el-dialog-sip :dialog-show="personLibraryShow" :dialog-title="personLibraryTitle" :dialog-width="'40%'" @dialogShowChange="dialogShowChange">
        <div slot="main" class="pd-lr30">
          <el-form ref="personLibraryForm" :model="personLibraryForm" :inline="true">
            <el-form-item label="搜索姓名:" prop="name">
              <el-input v-model="personLibraryForm.name" v-trim placeholder="请输入姓名" class="w80" />
            </el-form-item>
            <el-form-item label="" prop="">
              <el-button type="primary" size="small" class=" but-search but" @click="checkPerson(personLibraryForm.name,'libraryTable')">
                <svg-icon icon-class="sousuo" class="mr5 " font-size="16px" /><span>查询</span>
              </el-button>
            </el-form-item>
          </el-form>
          <table-list v-if="personLibraryShow" ref="libraryTable" class="mt10" api="/api/home/user/person/list" :page-size="10" :search-param="personLibraryForm" :keep-alive="true" :project-id="true">
            <el-table-column :label="'姓名'">
              <template slot-scope="scope">
                {{ scope.row.name }}
              </template>
            </el-table-column>
            <el-table-column :label="'身份证号'">
              <template slot-scope="scope">
                <span class="no-warp"> {{ scope.row.idCardNumber }}</span>
              </template>
            </el-table-column>
            <el-table-column :label="'手机号'">
              <template slot-scope="scope">
                {{ scope.row.phone }}
              </template>
            </el-table-column>
            <el-table-column :label="'年龄'" width="80">
              <template slot-scope="scope">
                {{ scope.row.age }}
              </template>
            </el-table-column>
            <el-table-column :label="'性别'" width="80">
              <template slot-scope="scope">
                {{ scope.row.SexTypeIntro }}
              </template>
            </el-table-column>
            <el-table-column :label="'操作'" width="80">
              <template slot-scope="scope">
                <div class="just_warp">
                  <span class="opr-btn btn-edit mb8" @click="chooseLibrary(scope.row)">选择</span>
                </div>
              </template>
            </el-table-column>
          </table-list>
        </div>
        <div slot="footer">
          <el-button size="small" @click="personLibraryShow=false">关闭</el-button>
        </div>
      </el-dialog-sip>
      <!-- 人员导入 12.1 -->
      <el-dialog v-if="personnelImportShow" width="24%" :title="personnelImportTitle" :close-on-click-modal="true" :visible.sync="personnelImportShow" style="height:1080px" class="trans_origin trans_tionEi ">
        <el-form ref="personnelImportForm" class="personnelImport" :model="personnelImportForm" :rules="personnelImportFormRules" style="padding:0 20px">
          <el-form-item class="record_item" prop="importUrl">
            <el-input v-model="personnelImportForm.importUrl" class="w180" clearable />
            <upload-file-mul :file-name="true" :all="true" :text="'上传模板'" :accept="'*'" class="" :bind-list.sync="importUrl" :limit="1" :size="10000000" />
            <el-button size="small" class="tem_btn" @click="templateExport()">模板导出</el-button>
          </el-form-item>
        </el-form>
        <span slot="footer">
          <el-button size="small" @click="personnelImportShow=false">取消</el-button>
          <el-button type="primary" size="small" :loading="butDis" @click="saveAddPerImport('personnelImportForm')">保存</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import UploadFileMul from '@/components/UploadFile/UploadFileMul'
import { mapGetters } from 'vuex'
import ShopCart from '@/components/shopBall/index.vue'
import { setPersonnelFirstHint, getPersonnelFirstHint } from '@/utils/auth'
import { projectEdit } from '@/api/projectInfo'
import { ossToken } from '@/api/config'
import Upload from '@/components/Upload'
import global from '@/utils/global'
import { positiveInteger } from '@/utils/validate'
import { isvalidatePhone, figure, characters, NumberCheck } from '@/utils/validate'
import { staffAdd, staffEdit, staffInfo, staffAllocate, staffBatchAllocate, staffBatchStaffStatus, staffStaffStatus, staffBatchBind, staffBind, staffReport, staffEntranceCard, staffBatchReport, staffExport, synchronization, authorizationInfo, healthRecordInfo, projectDataSync, staffImportStaff } from '@/api/personnel'
import { organizeDelete } from '@/api/organize'
import { commonProjects, commonLabours, labourTeamTree, projectTeamTree, downloadQRCode, realNamePlatformFiled } from '@/api/config'
export default {
  components: { Upload, ShopCart, UploadFileMul },
  data() {
    const validateContractTime = (rule, value, callback) => {
      if (this.personnelAddForm.contract.contractTime.length === 0 && this.personnelAddFormRules['contractTime'].required) {
        callback(new Error('请选择合同有效期'))
      } else {
        callback()
      }
    }

    const validateIdCardStartTime = (rule, value, callback) => {
      if (!value && this.personnelAddFormRules['idCardStartTime'].required) {
        callback(new Error('请选择身份证有效日期'))
      } else {
        callback()
      }
    }
    const validateIdCardEndTime = (rule, value, callback) => {
      if (this.personnelAddFormRules['idCardEndTime'].required && (!this.LongTermTime && !this.personnelAddForm.idCardEndTime)) {
        callback(new Error('请选择身份证有效日期'))
      } else {
        callback()
      }
    }
    const validateIdcard = (rule, value, callback) => {
      const str = /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/
      if (!str.test(this.personnelAddForm.idCardNumber) && this.personnelAddFormRules['idCardNumber'][0].required) {
        callback(new Error('请输入正确的身份证'))
      } else {
        callback()
      }
    }
    const validateBirthday = (rule, value, callback) => {
      if (!this.personnelAddForm.birthday && this.personnelAddFormRules['birthday'].required) {
        callback(new Error('请选择出生日期'))
      } else if (this.personnelAddForm.idCardNumber && this.personnelAddFormRules['birthday'].required) {
        const idCardNumber = this.personnelAddForm.idCardNumber.substring(6, 14)
        if (idCardNumber !== value) {
          callback(new Error('请选择正确的出生日期'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    const validatePhone = (rule, value, callback) => {
      if (!isvalidatePhone(this.personnelAddForm.phone) && this.personnelAddFormRules['phone'][0].required) {
        callback(new Error('请输入正确的手机号'))
      } else {
        callback()
      }
    }
    const validateImages = (rule, value, callback) => {
      if (!value.length && this.personnelAddFormRules['images'].required) {
        callback(new Error('请至少上传一张照片'))
      } else {
        callback()
      }
    }
    const validateCatePath = (rule, value, callback) => {
      if (!this.personnelAddForm.certificate.certificatePath && this.personnelAddFormRules['certificatePath'].required) {
        callback(new Error('请上传证书照片'))
      } else {
        callback()
      }
    }
    return {
      NumberCheck,
      activeName: '1',
      positiveInteger,
      ExampleUrl: require('@/img/Attendance/qrCodeExample.png'),
      availableImg: require('@/img/Attendance/available.png'),
      catePath: require('@/img/Attendance/catePath.png'),
      idCardImgShow: true,
      idCard_img: '', // 读取身份证照片
      projectIdList: [], // 项目下拉
      labourList: [], // 单位下拉
      butDis: false,
      sectionList: [], // 选中的人数
      constructionList: [], // 调配下拉
      skillLevelType: [], // 北京住建部 技能等级下拉
      skillCertificateList: [], // 北京住建部 技能证书下拉
      deployTitle: '批量调配',
      deployNum: 0, // 调配人数
      deployFormRules: {
        projectId: {
          required: true,
          trigger: 'change',
          message: '请选择项目'
        },
        dataId: {
          required: true,
          trigger: 'change',
          message: '请选择班组'
        }
      },
      deployForm: {
        projectId: '',
        dataId: ''
      }, // 调配表单
      // worker: [], // 工人类型
      keyPersonProps: 0, // 级联key
      teamGrounp: [], // 班组
      staffType: [], // 员工类型
      typeWork: [],
      personnelTitle: '新增人员',
      deployShow: false,
      personnelForm: {
        projectId: '',
        labourId: '',
        name: '',
        phone: '',
        workType: '',
        status: '',
        teamId: '',
        teamIdLists: [],
        personnelStatus: '',
        staffStatus: '',
        reportingSystemStatus: '',
        type: '',
        infoNullTypes: '', // 0831 人员信息缺少类型,144
        staffAuthorizationStatus: '' // 0831 授权状态
      },
      personnelAddForm: {
        name: '',
        idCardNumber: '',
        grantOrg: '',
        sexType: '',
        cultureLevelType: '',
        projectId: '',
        politicsType: '',
        phone: '',
        teamId: '',
        workType: '',
        workRole: '',
        entryTime: '',
        idCardTime: '',
        idCardStartTime: '',
        idCardEndTime: '',
        place: '',
        nation: '',
        address: '',
        labourId: [],
        images: [],
        depositBank: '',
        bankNumber: '',
        constructionSubentry: '',
        bodyTemperature: '',
        diastolicPressure: '',
        systolicPressure: '',
        healthStatus: '',
        healthDate: '',
        tertiaryEducation: '',
        birthday: '',
        idCardPhoto: '',
        type: '',
        reportingSystemStatus: 101,
        contract: {
          contractStartTime: '',
          contractEndTime: '',
          contractStatus: null,
          contractNumber: '',
          contractPeriodType: '',
          contractTime: [],
          payDay: null,
          salaryMethod: '',
          approvedStandard: null
        },
        certificate: {
          skillLevel: '',
          skillCertificate: '',
          certificateType: '',
          certificateNo: '',
          certificateDate: '',
          certifyingSuthority: '',
          certificateIndate: '',
          certificatePath: ''
        }
      },
      workRole: [],
      nationList: [],
      certificateTypeList: [],
      salaryMethodList: [],
      personnelAddFormRules: {
        diastolicPressure: { // 舒张压
          required: false,
          trigger: 'blur',
          message: '请输入舒张压'
        },
        systolicPressure: { // 收缩压
          required: false,
          trigger: 'blur',
          message: '请输入收缩压'
        },
        healthStatus: { // 体检状态
          required: false,
          trigger: 'blur',
          message: '请输入体检状态'
        },
        bodyTemperature: { // 体温
          required: false,
          trigger: 'blur',
          message: '请输入体温'
        },
        healthDate: { // 体检日期
          required: false,
          trigger: 'change',
          message: '请选择体检日期'
        },
        bankNumber: { // 银行账号
          required: false,
          trigger: 'blur',
          message: '请输入银行账号'
        },
        depositBank: { // 开户银行
          required: false,
          trigger: 'blur',
          message: '请输入开户银行'
        },
        'certificate.certificateType': { // 证书类别
          required: false,
          trigger: 'change',
          message: '请选择证书类别'
        },
        'contract.approvedStandard': { // 工资核定标准
          required: false,
          trigger: 'blur',
          message: '请输入工资核定标准'
        },
        'contract.salaryMethod': { // 核定方式
          required: false,
          trigger: 'change',
          message: '请选择核定方式'
        },
        'contract.payDay': { // 发薪日
          required: false,
          trigger: 'change',
          message: '请选择发薪日'
        },
        'contract.contractNumber': { // 合同编号
          required: false,
          trigger: 'blur',
          message: '请输入合同编号'
        },
        'contract.contractStatus': { // 合同签订状态
          required: false,
          trigger: 'blur',
          message: '请选择合同签订状态'
        },
        name: { // 姓名
          required: false,
          trigger: 'blur',
          message: '请输入姓名'
        },
        idCardNumber: [{ // 身份证号
          required: false,
          trigger: 'blur',
          validator: validateIdcard
        }, {
          min: 18,
          message: '请输入正确的身份证',
          max: 18
        }],
        grantOrg: { // 发证机关
          required: false,
          trigger: 'blur',
          message: '请输入发证机关'
        },
        reportingSystemStatus: { // 同步
          required: true,
          message: '请选择是否同步',
          trigger: 'change'
        },
        sexType: { // 性别
          required: true,
          message: '请选择性别',
          trigger: 'change'
        },
        birthday: { // 出生日期
          required: false,
          trigger: 'change',
          message: '请选择出生日期',
          validator: validateBirthday
        },
        politicsType: { // 政治面貌
          required: false,
          trigger: 'change',
          message: '请选择政治面貌'
        },
        cultureLevelType: { // 文化程度
          required: false,
          trigger: 'change',
          message: '请选择文化程度'
        },
        phone: [{ // 手机号
          trigger: 'blur',
          required: false,
          validator: validatePhone
        }, {
          min: 11,
          message: '请输入11位手机号',
          max: 11
        }],
        constructionSubentry: { // 施工分项
          required: false,
          trigger: 'blur',
          message: '请输入施工分项'
        },
        projectId: {
          required: false,
          trigger: 'change',
          message: '请选择所属项目'
        },
        teamId: { // 班组
          required: false,
          trigger: 'change',
          message: '请选择班组'
        },
        workType: { // 工种
          required: false,
          trigger: 'change',
          message: '请选择工种'
        },
        workRole: { // workRole
          required: false,
          trigger: 'change',
          message: '请选择工人类型'
        },
        entryTime: { // 入场时间
          required: false,
          trigger: 'change',
          message: '请选择入场时间'
        },
        'contract.contractPeriodType': { // 合同期限类型
          required: false,
          trigger: 'change',
          message: '请选择合同期限类型'
        },
        contractTime: { // 合同有效期
          required: false,
          trigger: 'change',
          validator: validateContractTime
        },
        idCardStartTime: { // 身份证起始日期
          required: false,
          trigger: 'change',
          validator: validateIdCardStartTime
        },
        idCardEndTime: { // 身份证结束日期
          required: false,
          trigger: 'change',
          validator: validateIdCardEndTime
        },
        place: { // 籍贯
          required: false,
          trigger: 'blur',
          message: '请输入籍贯'
        },
        nation: { // 民族
          required: false,
          trigger: 'change',
          message: '请选择民族'
        },
        address: { // 身份证住址
          required: false,
          trigger: 'blur',
          message: '请输入家庭住址'
        },
        labourId: { // 班组 绑定的参建单位
          required: false,
          trigger: 'change',
          message: '请选择班组'
        },
        images: { // 人脸
          required: false,
          trigger: 'change',
          validator: validateImages
        },
        tertiaryEducation: { // 三级教育
          required: false,
          trigger: 'blur',
          message: '请选择三级教育日期'
        },
        'certificate.skillLevel': { // 技能等级
          required: false,
          trigger: 'change',
          message: '请选择技能等级'
        },
        'certificate.skillCertificate': { //  技能证书
          required: false,
          trigger: 'change',
          message: '请选择技能证书'
        },
        'certificate.certificateNo': { // 证书编号
          required: false,
          trigger: 'blur',
          message: '请输入证书编号'
        },
        'certificate.certificateDate': { // 发证日期
          required: false,
          trigger: 'change',
          message: '请选择发证日期'
        },
        'certificate.certifyingSuthority': { // 发证机构
          required: false,
          trigger: 'blur',
          message: '请输入发证机构'
        },
        'certificate.certificateIndate': { // 证书有效期
          required: false,
          trigger: 'change',
          message: '请选择证书有效期'
        },
        certificatePath: { // 证书照片
          required: false,
          trigger: 'change',
          // message: '请上传证书照片'
          validator: validateCatePath
        },
        type: { // 请选择员工类型
          required: false,
          trigger: 'blur',
          message: '请选择员工类型'
        }
      },
      emptyRules: {},
      figure,
      expireTimeOption: {
        disabledDate: (time) => {
          return time.getTime() > new Date().getTime()
        }
      },
      entranceForm: {},
      entranceList: [], // 门禁卡列表
      entranceRow: {},
      sexTypeList: [],
      cultureLevelType: [],
      workType: [],
      personnelStatus: [],
      workerType: [],
      // workerChooseType: [], // 新增/ 编辑工种列表 须选择参建单位跟员工类型  6.4 更新 工种直接调接口
      projectList: [],
      politicsType: [],
      tempAddGrounp: [],
      contractPeriodType: [],
      appearStatus: [],
      dataIdTypes: [],
      deployRow: {}, // 列表单一数据
      staffStatus: [], // 人员状态
      infoNullTypes: [], // 人员信息
      staffAuthorizationStatus: [], // 授权状态
      healthStatusList: [], // 体检状态
      editEmptyVerify: {}, // 编辑时当数据为空时可以编辑
      dataIdProps: {
        value: 'dataId',
        label: 'name',
        children: 'teams'
      },
      tempAddProps: {
        value: 'id',
        label: 'name',
        children: 'teams'
      },
      accordOffSideForm: {
        noSignExit: 0,
        noSignExitDay: ''

      },
      personnelShow: false,
      downQRCodeShow: false, // 初次人员界面 弹框展示
      srcList: [],
      qrCodeImg: '', // app 二维码下载图片
      qrCodeImgShow: false,
      characters,
      videoWidth: 500,
      videoHeight: 500,
      imgSrc: '',
      thisCancas: null,
      thisContext: null,
      thisVideo: null,
      collectShow: false,
      accordOffSideShow: false,
      domain: global.domain,
      upData: {
        key: '',
        token: ''
      },
      exportLoading: false,
      LongTermTime: false, // 是否选中长期
      exitShow: false,
      transScale: 1,
      exitRow: {},
      exitTitle: '请选择退场时间', // 平台发送退场时间给到住建局，住建局匹配退场时间（针对杭州）
      exitAddForm: {
        exitTime: ''
      },
      exitAddFormRules: {
        exitTime: {
          required: true,
          trigger: 'change',
          message: '请选择退场时间'
        }
      },
      AddPersonName: 'person',
      authDisabled: false,
      systemSyncDisabled: false,
      time: '',
      authoriShow: false,
      authoriList: [], // 授权的列表
      personLibraryShow: false, // 人员库显示
      personLibraryTitle: '人员库搜索结果',
      personLibraryForm: {
        name: ''
      },
      addClickEvent: null,
      personnelImportShow: false, // 人员导入
      personnelImportTitle: '花名册导入',
      personnelImportForm: {
        importUrl: ''
      },
      personnelImportFormRules: {
        importUrl: {
          required: true,
          trigger: 'blur',
          message: '请上传模板'
        }
      },
      importUrl: []
    }
  },
  computed: {
    ...mapGetters([
      'projectId',
      'platform',
      'navBarProjectList',
      'userInfo'
    ])
  },
  watch: {
    importUrl: {
      handler(newVal) {
        if (newVal.length) {
          console.log(newVal)
          this.personnelImportForm.importUrl = newVal[0].url
        }
      },
      deep: true,
      immediate: true
    },
    'personnelImportForm.importUrl'(newVal) {
      if (!newVal) {
        this.importUrl = []
      }
    }
  },
  created() {
  },
  mounted() {
    this._realNamePlatformFiled()
    // this.personHint()
    this._commonProjects()
    this._commonLabours()
    this.selectStartGet()
    // this._labourTeamTree()
    this._ossToken()
    this.init()
    this.getTeamList()
  },
  methods: {
    saveAddPerImport(formName) {
      this.$refs[formName].validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = {
            importUrl: this.personnelImportForm.importUrl,
            projectId: this.projectId
          }
          const data = await staffImportStaff(postData)
          if (data.code === 20000) {
            this.butDis = false
            if (data.data.errorMessage) {
              this.$message.warning({
                duration: 6000,
                dangerouslyUseHTMLString: true,
                message: `成功导入行数:&ensp;${data.data.successNumber} 行 <br/> <br/> 失败原因:&ensp;${data.data.errorMessage}`
              })
            } else {
              this.$message.success(`导入成功,导入${data.data.successNumber}条`)
            }
            this.personnelImportShow = false
            this.search()
          } else {
            this.butDis = false
            this.$message.warning('导入失败')
          }
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return false
        }
      })
    },
    templateExport() { // 花名册模板导出
      const url = 'https://oss.zhihanyun.com/花名册模板.xlsx'
      const result = this.$fn.templateExport(url)
      console.log(result)
      if (result) this.$message.success('导出成功')
    },
    personnelImport() {
      this.importUrl = []
      this.personnelImportForm.importUrl = ''
      this.personnelImportShow = true
    },
    async getphysicalData() {
      if (!this.personnelAddForm.staffId) {
        this.$message.warning('请选择人员')
        return
      }
      const postData = {
        staffId: this.personnelAddForm.staffId
      }
      const data = await healthRecordInfo(postData)
      if (data.code === 20000) {
        if (data.data) {
          this.personnelAddForm = { ...this.personnelAddForm, ...data.data }
        } else {
          this.$message.warning('请先安装智能体检仪后进行体检')
        }
      }
    },
    chooseLibrary(row) {
      this.personnelAddForm = { ...this.personnelAddForm, ...row }
      this.personLibraryShow = false
    },
    dialogShowChange(val) {
      this.personLibraryShow = val
    },
    async checkPerson(name, val) { // 搜索人员库列表
      if (name.length >= 2) {
        if (val) {
          this.$refs.libraryTable.fetchData()
          return
        }
        this.personLibraryForm.name = name
        this.personLibraryShow = true
      } else {
        this.$message.warning('请输入完整姓名')
      }
    },
    async batchAuthorization(value) {
      const postData = {
        projectId: this.projectId
      }
      let data
      let time
      if (value === 'authDisabled') {
        this.authDisabled = true
        time = 30
        data = await synchronization(postData)
      } else if (value === 'systemSync') {
        this.systemSyncDisabled = true
        time = 60
        data = await projectDataSync(postData)
      }

      if (data.code === 20000) {
        this.successMess('操作成功')
        this.time = time
        const interval = setInterval(() => {
          // 减号执行的位置决定if中的判断条件
          this.time--
          // 停止定时器
          if (this.time < 0) {
            this.authDisabled = false
            this.systemSyncDisabled = false
            clearInterval(interval)
          }
        }, 1000)
      } else {
        this.authDisabled = false
        this.systemSyncDisabled = false
      }
    },
    async authShowStatus(row) {
      const postData = {
        staffId: row.staffId
      }
      const data = await authorizationInfo(postData)
      if (data.code === 20000) {
        this.authoriList = data.data
        this.authoriShow = true
      }
    },
    getTeamList() {
      this.personnelAddForm.projectId = this.projectId
      this.deployProject('add')
    },
    async _realNamePlatformFiled() {
      const typeList = [101, 107] //     114  人员状态
      const verificationList = []// 所有的验证项
      if (!this.platform) {
        this.$message.warning('请联系中天智晗方进行相关配置')
        return false
      }
      Object.keys(typeList).forEach(async(item) => { //
        const postData = {
          platform: this.platform,
          type: typeList[item]
        }
        const data = await realNamePlatformFiled(postData)
        if (data.code === 20000) {
          verificationList.push(...data.data.array)
        }
        const filedNameList = [] // 所有必填验证项
        verificationList.forEach(item => {
          if (item.viewRequired === 1) {
            filedNameList.push(item.filedName)
          }
        })
        Object.keys(filedNameList).forEach(pl => {
          if (filedNameList[pl] === 'contractEndTime' || filedNameList[pl] === 'contractStartTime') {
            this.personnelAddFormRules['contractTime'].required = true
          } else if (filedNameList[pl] === 'contractNumber' || filedNameList[pl] === 'payDay' || filedNameList[pl] === 'contractStatus' || filedNameList[pl] === 'contractPeriodType' || filedNameList[pl] === 'salaryMethod' || filedNameList[pl] === 'approvedStandard') { // 合同对象
            this.personnelAddFormRules[`contract.${filedNameList[pl]}`].required = true
          } else if (filedNameList[pl] === 'skillLevel' || filedNameList[pl] === 'skillCertificate' || filedNameList[pl] === 'certificateType' || filedNameList[pl] === 'certificateNo' || filedNameList[pl] === 'certificateDate' || filedNameList[pl] === 'certifyingSuthority' || filedNameList[pl] === 'certificateIndate') { // 技能对象
            this.personnelAddFormRules[`certificate.${filedNameList[pl]}`].required = true
          } else {
            if (Object.prototype.toString.call(this.personnelAddFormRules[filedNameList[pl]]) === '[object Object]') {
              this.personnelAddFormRules[filedNameList[pl]].required = true
            } else if (Object.prototype.toString.call(this.personnelAddFormRules[filedNameList[pl]]) === '[object Array]') {
              this.personnelAddFormRules[filedNameList[pl]][0].required = true
            }
          }
        })
      })
    },
    init() {
      const cancalDebounce = this.$fn.debounce(this.initScreen, 500)
      window.addEventListener('resize', cancalDebounce)
      this.initScreen()
    },
    initScreen() {
      const windowWidth = document.documentElement.clientWidth || document.body.clientWidth
      this.transScale = windowWidth / 1920
    },
    exportAffirm() {
      this.$confirm('确认要导出人员信息吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        console.log(1)
        this.exportList()
      }).catch(() => { return })
    },
    exportList() {
      this.exportLoading = true
      const _this = this
      this.exportNotify = this.$notify({
        title: '提示',
        type: 'warning',
        dangerouslyUseHTMLString: true,
        duration: 0,
        message:
          '<div class="mb20">工人信息数据正在处理中，请稍后...<i class="el-icon-loading"></i></span></span></div></span></span><button id="exportBtn" type="button" class="el-button el-button--primary"><span>取消导出</span></button>',
        onClose() {
          _this.exportLoading = false
          clearInterval(_this.exportTimer)
        }
      })
      if (this.addClickEvent) {
        document.getElementById('exportBtn').removeEventListener('click', _this.addClickEvent)
      }

      this.exportTimer = setInterval(async() => {
        const postData = {
          projectId: this.projectId
        }
        const data = await staffExport(postData)
        if (data.code === 901060) {
          this.exportLoading = false
          this.exportNotify.close()
          this.$message.error('工人信息数据导出失败，请稍后重试或联系系统管理员')
        } else {
          if (data.data.value) {
            window.location.href = data.data.value
            this.exportLoading = false
            this.exportNotify.close()
            clearInterval(this.exportTimer)
          }
        }
      }, 1000)
      this.addClickEvent = function() {
        _this.exportLoading = false
        clearInterval(_this.exportTimer)
        _this.exportNotify.close()
      }
      this.$nextTick(() => {
        document.getElementById('exportBtn').addEventListener('click', _this.addClickEvent)
      })
    },
    accordOffSide() {
      this.accordOffSideShow = true
      this.accordOffSideForm.noSignExit = this.navBarProjectList.noSignExit
      this.accordOffSideForm.noSignExitDay = this.navBarProjectList.noSignExitDay
    },
    async saveAccordOffSide() {
      const postData = {
        ...this.navBarProjectList,
        noSignExit: this.accordOffSideForm.noSignExit,
        noSignExitDay: this.accordOffSideForm.noSignExitDay
      }
      const data = await projectEdit(postData)
      if (data.code === 20000) {
        const projectList = { ...this.navBarProjectList, noSignExitDay: this.accordOffSideForm.noSignExitDay, noSignExit: this.accordOffSideForm.noSignExit }
        this.$store.dispatch('app/projectList', projectList)
        this.accordOffSideShow = false
        this.successMess('操作成功')
      }
    },
    pictureUpload() {
      this.$refs.upload.click()
    },
    humanExplain() {
      window.open('https://oss.zhihanyun.com/%E6%B3%A8%E5%86%8C%E7%85%A7%E7%89%87%E8%A7%84%E8%8C%83%E8%AF%B4%E6%98%8E.pdf', '_blank')
    },
    plugInDown() { // 读取插件下载
      window.location.href = 'https://donpun.com/site/files/ZKIDROnline.exe'
    },
    _ossToken() {
      ossToken().then(res => {
        this.upData.token = res.data.value
      })
    },
    uploadBase64(url, val) {
      const filename = Math.floor(Math.random() * 100000) // 随机数
      const file = this.dataURLtoFile(url, filename)
      this.upData.key = new Date().getTime() + '_' + filename + '.png'
      const params = new FormData()
      params.append('file', file)
      params.append('key', this.upData.key)
      params.append('token', this.upData.token)
      const config = {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
      this.$axios.post('https://up.qbox.me/', params, config).then(res => {
        const img = this.domain + res.data.key
        if (val === 'idCardPhoto') { // 读取身份证
          this.personnelAddForm.idCardPhoto = img
        }
        if (val === 'photograph') { // 人脸采集 拍照
          this.personnelAddForm.images.push({
            name: filename + '.png',
            url: img
          })
        }
      }).catch((err) => {
        console.log(err)
        return false
      })
    },
    personnelAddClose() {
      this.collectShow = false
      if (this.thisVideo) {
        this.thisVideo.srcObject.getTracks()[0].stop()
      }
      this.personnelShow = false
    },
    getCompetence() {
      this.collectShow = true
      var _this = this
      this.thisCancas = document.getElementById('canvasCamera')
      this.thisContext = this.thisCancas.getContext('2d')
      this.thisVideo = document.getElementById('videoCamera')
      // 旧版本浏览器可能根本不支持mediaDevices，我们首先设置一个空对象
      if (navigator.mediaDevices === undefined) {
        navigator.mediaDevices = {}
      }
      // 一些浏览器实现了部分mediaDevices，我们不能只分配一个对象
      // 使用getUserMedia，因为它会覆盖现有的属性。
      // 这里，如果缺少getUserMedia属性，就添加它。
      if (navigator.mediaDevices.getUserMedia === undefined) {
        navigator.mediaDevices.getUserMedia = function(constraints) {
          // 首先获取现存的getUserMedia(如果存在)
          var getUserMedia =
            navigator.webkitGetUserMedia ||
            navigator.mozGetUserMedia ||
            navigator.getUserMedia
          // 有些浏览器不支持，会返回错误信息
          // 保持接口一致
          if (!getUserMedia) {
            return Promise.reject(
              new Error('getUserMedia is not implemented in this browser')
            )
          }
          // 否则，使用Promise将调用包装到旧的navigator.getUserMedia
          return new Promise(function(resolve, reject) {
            getUserMedia.call(navigator, constraints, resolve, reject)
          })
        }
      }
      var constraints = {
        audio: false,
        video: {
          width: this.videoWidth,
          height: this.videoHeight,
          transform: 'scaleX(-1)'
        }
      }
      navigator.mediaDevices
        .getUserMedia(constraints)
        .then(function(stream) {
          // 旧的浏览器可能没有srcObject
          if ('srcObject' in _this.thisVideo) {
            _this.thisVideo.srcObject = stream
          } else {
            // 避免在新的浏览器中使用它，因为它正在被弃用。
            _this.thisVideo.src = window.URL.createObjectURL(stream)
          }
          _this.thisVideo.onloadedmetadata = function(e) {
            _this.thisVideo.play()
          }
        })
        .catch((err) => {
          console.log(err)
        })
    },
    //  绘制图片（拍照功能）
    setImage() {
      if (this.personnelAddForm.images.length >= 3) {
        this.$message.warning('人脸照片只能上传三张')
        return false
      }
      var _this = this
      // 点击，canvas画图
      _this.thisContext.drawImage(
        _this.thisVideo,
        0,
        0,
        _this.videoWidth,
        _this.videoHeight
      )
      // 获取图片base64链接
      var image = this.thisCancas.toDataURL('image/png')
      _this.imgSrc = image
      _this.uploadBase64(_this.imgSrc, 'photograph')
    },
    // base64转文件
    dataURLtoFile(dataurl, filename) {
      var arr = dataurl.split(',')
      var mime = arr[0].match(/:(.*?);/)[1]
      var bstr = atob(arr[1])
      var n = bstr.length
      var u8arr = new Uint8Array(n)
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n)
      }
      return new File([u8arr], filename, { type: mime })
    },
    // 关闭摄像头
    stopNavigator() {
      if (this.thisVideo.srcObject) {
        this.thisVideo.srcObject.getTracks()[0].stop()
      }
      this.collectShow = false
    },
    handleClick() {

    },
    readIdCard() { // 读取 身份证
      const config = {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
      this.$axios.get('http://127.0.0.1:24010/ZKIDROnline/ScanReadIdCardInfo?OP-DEV=1&CMD-URL=4&REPEAT=1&READTYPE=1', config).then(res => {
        if (res.status === 200) {
          const parse = res.data.replace(/\\/g, '/')
          const data = JSON.parse(parse)
          this.idCardImgShow = false
          this.personnelAddForm = {
            ...this.personnelAddForm,
            name: data.Certificate.Name,
            sexType: data.Certificate.Sex === '男' ? 101 : 102,
            nation: data.Certificate.Nation,
            birthday: data.Certificate.Birthday,
            idCardNumber: data.Certificate.IDNumber,
            address: data.Certificate.Address,
            grantOrg: data.Certificate.IDIssued,
            idCardTime: [data.Certificate.IssuedData, data.Certificate.ValidDate],
            idCardStartTime: data.Certificate.IssuedData,
            idCardEndTime: data.Certificate.ValidDate
          }
          this.idCard_img = 'data:image/png;base64,' + data.Certificate.Base64Photo
          this.uploadBase64(this.idCard_img, 'idCardPhoto')
        }
        this.$message.success('读取身份成功')
      }).catch((e) => {
        this.$message.warning('读取失败')
      })
    },
    personHint() {
      if (Number(getPersonnelFirstHint()) === 1) {
        this._downloadQRCode()
        setPersonnelFirstHint(2)
      }
    },
    qrCodeClose() {
      this.downQRCodeShow = false
      this.qrCodeImgShow = true
      this.$refs.cart.drop(this.$refs.qrOcde_h4)
    },
    async _downloadQRCode() {
      // const clientType = this.$fn.appSource() === 'andriod' ? 102 : 101
      const postData = {
        appType: 101
        // clientType: clientType
      }
      const data = await downloadQRCode(postData)
      if (data.code === 20000) {
        this.qrCodeImg = data.data.value
        this.downQRCodeShow = true
        this.qrCodeImgShow = true
        const timer = setTimeout(() => {
          if (this.downQRCodeShow) { // 区分点击 / 自动 点击之后不需要执行
            this.qrCodeClose()
          }
          this.downQRCodeShow = false
          clearTimeout(timer)
        }, 3000)
      }
    },
    async deployProject(val) { // add 添加/编辑  deploy 调配
      let postData
      if (val === 'deploy') {
        postData = {
          projectId: this.deployForm.projectId
        }
      }
      if (val === 'add') {
        postData = {
          projectId: this.personnelAddForm.projectId
        }
      }
      const data = await projectTeamTree(postData)
      if (data.code === 20000) {
        if (data.data.array && data.data.array.length > 0) {
          if (val === 'deploy') {
            data.data.array.map(item => {
              item.name = item.corpName
              item.dataId = item.labourId
              if (item.teams && item.teams.length > 0) {
                item.teams.map(j => { j.dataId = j.teamId })
              }
            })
            this.keyPersonProps++
            this.dataIdTypes = data.data.array
          }
          if (val === 'add') {
            data.data.array.map(item => {
              item.name = item.corpName
              item.id = item.labourId
              if (item.teams && item.teams.length > 0) {
                item.teams.map(j => { j.id = j.teamId })
              }
            })
            this.keyPersonProps++
            this.tempAddGrounp = data.data.array
          }
        } else {
          this.dataIdTypes = []
          this.tempAddGrounp = []
        }
      }
    },
    contractTimeChange(data) {
      // console.log(data)
      this.personnelAddForm.contract.contractStartTime = data[0]
      this.personnelAddForm.contract.contractEndTime = data[1]
    },
    chcekLongTerm() {
      this.LongTermTime = true
      this.personnelAddForm.idCardEndTime = ''
    },
    idCardTimeChange(data) {
      this.LongTermTime = false
    },
    changeWorkType(val) {
      if (Number(val) === 101) {
        this.workerType = this.managerList
      } else {
        this.workerType = this.archList
      }
      console.log(this.managerList, this.archList)
      this.personnelAddForm.workType = ''
    },
    selectStartGet() {
      const dataList = [137, 111, 114, 130, 142, 143, 144] //     114  人员状态
      const PlatformDataList = [401, 402, 403, 405, 406, 407, 408, 409, 410, 601, 602] // 401 员工类型 402 工种类型 403 政治面貌 405 性别 406 文化程度 407 技能等级 408 技能证书 601 合同期限类型 602 工资核定方式 410 技能证书类别409 民族
      Object.keys(dataList).forEach(async(item) => {
        const data = await this.$fn._commonEnums(dataList[item])
        if (dataList[item] === 137) {
          this.personnelStatus = data
        }
        if (dataList[item] === 111) {
          this.appearStatus = data
        }
        if (dataList[item] === 114) {
          this.staffStatus = data
        }
        if (dataList[item] === 130) {
          this.staffType = data
        }
        if (dataList[item] === 142) {
          this.healthStatusList = data
        }
        if (dataList[item] === 143) {
          this.staffAuthorizationStatus = data
        }
        if (dataList[item] === 144) {
          this.infoNullTypes = data
        }
      })
      Object.keys(PlatformDataList).forEach(async(item) => {
        const data = await this.$fn._enumsForPlatform(PlatformDataList[item], this.projectId)
        if (PlatformDataList[item] === 401) {
          this.workRole = data
        }
        if (PlatformDataList[item] === 402) {
          this.workerType = data
          const archList = [] // 建筑工人
          const managerList = [] // 管理人员
          this.workerType.map(item => {
            if (Number(item.code) < 1000) {
              archList.push(item)
            } else {
              managerList.push(item)
            }
          })
          this.archList = archList
          this.managerList = managerList
        }
        if (PlatformDataList[item] === 403) {
          this.politicsType = data
        }
        if (PlatformDataList[item] === 405) {
          this.sexTypeList = data
        }
        if (PlatformDataList[item] === 406) {
          this.cultureLevelType = data
        }
        if (PlatformDataList[item] === 407) {
          this.skillLevelType = data
        }
        if (PlatformDataList[item] === 408) {
          this.skillCertificateList = data
        }
        if (PlatformDataList[item] === 409) {
          this.nationList = data
        }
        if (PlatformDataList[item] === 410) {
          this.certificateTypeList = data
        }
        if (PlatformDataList[item] === 601) {
          this.contractPeriodType = data
        }
        if (PlatformDataList[item] === 602) {
          this.salaryMethodList = data
        }
      })
    },
    async chooseWorkerType(val) {
      if (val === 'labourId') {
        this.personnelAddForm.teamId = this.personnelAddForm.labourId[1]
      }
      if (val === 'serch') {
        this.personnelForm.teamId = this.personnelForm.teamIdLists[1]
      }
      // if (this.personnelAddForm.labourId.length > 0 && this.personnelAddForm.workRole) {
      //   const postData = {
      //     labourId: this.personnelAddForm.labourId[0],
      //     workRole: this.personnelAddForm.workRole,
      //     enumType: 117
      //   }
      //   const data = await commonEnums(postData)
      //   if (data.code === 20000) {
      //     this.workerChooseType = data.data.array
      //   }
      // }
    },
    // 查看照片
    showPic(pic) {
      this.srcList = []
      this.srcList.push(pic)
    },
    addEntrance() {
      this.entranceList.push({ code: '' })
    },
    async _commonProjects() { // 项目列表
      const data = await commonProjects()
      if (data.code === 20000) {
        this.projectIdList = data.data.array
      }
    },
    async _labourTeamTree() {
      const data = await labourTeamTree()
      if (data.code === 20000) {
        const projectList = []
        if (data.data.array && data.data.array.length > 0) {
          data.data.array.map(item => {
            if (item.teams && item.teams.length > 0) {
              item.teams.map(j => {
                projectList.push(j)
              })
            }
          })
        }
        this.projectList = projectList
      }
    },
    async _commonLabours() { // 参见单位列表
      const postData = {
        projectId: this.projectId
      }
      const data = await commonLabours(postData)
      this.labourList = data.data.array
    },
    saveAddPer(formName) { // 保存人员信息
      this.$refs[formName].validate(async(valid) => {
        if (valid) {
          this.butDis = true
          const postData = this.$fn.deepClone(this.personnelAddForm)
          if (this.personnelAddForm.workRole && this.personnelAddForm.type && (this.personnelAddForm.workRole === 101 && this.personnelAddForm.type === 102)) {
            this.$message.warning('管理人员的员工类型不能是临时员工，请重新选择')
            this.butDis = false
            return false
          }
          if (this.LongTermTime) {
            postData.idCardEndTime = '长期'
          }
          if (postData.images.length > 0) { // 照片
            const images = []
            postData.images.map(item => {
              images.push(item.url)
            })
            postData.images = images
          }
          let data
          let title
          if (this.personnelTitle === '新增人员') {
            postData.labourId = postData.labourId[0]
            data = await staffAdd(postData)
            title = '添加成功'
          }
          if (this.personnelTitle === '编辑员工') {
            postData.labourId = postData.labourId[0]
            data = await staffEdit(postData)
            title = '编辑成功'
          }
          if (data && data.code === 20000) {
            this.successMess(title)
          } else {
            this.butDis = false
          }
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return false
        }
      })
    },
    successMess(val) {
      this.$message.success(val)
      this.butDis = false
      this.personnelShow = false
      if (val === '添加成功') {
        this.search()
      } else {
        this.pageReset()
      }
    },
    pictureGather(row) { // 照片采集

    },
    batchAutonym(val, row) { // 上报实名信息
      let title
      if (val === 'batchAutonym') {
        if (this.sectionList.length === 0) {
          this.$message({
            type: 'error',
            message: '请选择要上报的人员!'
          })
          return
        }
        title = '确定要批量上报吗？'
      }
      if (val === 'autonym') {
        title = row.name + '确定要上报吗？'
      }
      this.$confirm(title, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        let data
        if (val === 'batchAutonym') {
          const staffIds = []
          this.sectionList.map(item => { staffIds.push(item.staffId) })
          const postData = {
            staffIds: staffIds
          }
          data = await staffBatchReport(postData)
        }
        if (val === 'autonym') {
          const postData = {
            staffId: row.staffId
          }
          data = await staffReport(postData)
        }
        if (data.code === 20000) {
          this.successMess('操作成功')
        }
      }
      )
    },
    addPersonnel(event) { // 添加人员
      if (!this.platform) {
        this.$message.warning('请联系中天智晗方进行相关配置')
        return false
      }
      this.$fn.resetVal(this.personnelAddForm)
      this.personnelAddForm.images = []
      this.personnelAddForm.certificate = {
        skillLevel: '',
        skillCertificate: '',
        certificateType: '',
        certificateNo: '',
        certificateDate: '',
        certifyingSuthority: '',
        certificateIndate: '',
        certificatePath: ''
      }
      this.personnelAddForm.contract = {
        contractStartTime: '',
        contractEndTime: '',
        contractStatus: null,
        contractNumber: '',
        contractPeriodType: '',
        contractTime: '',
        payDay: null,
        salaryMethod: '',
        approvedStandard: null
      }
      this.LongTermTime = false
      this.idCardImgShow = true
      this.tempAddGrounp = [] // 清空班组
      // this.workerChooseType = [] // 清空人员工种
      this.personnelTitle = '新增人员'
      this.personnelAddForm.projectId = this.projectId
      this.personnelAddForm.reportingSystemStatus = 101
      // this.personnelAddForm.sexType = 101
      this.deployProject('add') // 根据项目id赋值班组
      this.personnelShow = true
    },
    sectionChange(val) {
      this.sectionList = val
    },
    batchMandate(val, row) { // 批量授权 | 取消授权
      let title
      let status
      if (val === 'batchMandate') {
        if (this.sectionList.length === 0) {
          this.$message({
            type: 'error',
            message: '请选择要授权的人员!'
          })
          return
        }
        title = '确定要批量授权吗？'
        status = 101
      }
      if (val === 'mandate') {
        title = row.name + '确定要授权吗？'
        status = 101
      }
      this.$confirm(title, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async() => {
        let data
        if (val === 'batchMandate') {
          const staffIds = []
          this.sectionList.map(item => { staffIds.push(item.staffId) })
          const postData = {
            staffIds: staffIds,
            status: status
          }
          data = await staffBatchBind(postData)
        }
        if (val === 'mandate') {
          const postData = {
            staffId: row.staffId,
            status: status
          }
          data = await staffBind(postData)
        }
        if (data.code === 20000) {
          this.$message.success('操作成功')
          this.pageReset()
        }
      }).catch(() => { return })
    },
    saveExit() {
      this.$refs.exitAddForm.validate(async(valid) => {
        if (valid) {
          let postData
          let data
          if (this.sectionList.length === 0) { // 单条
            postData = {
              staffId: this.exitRow.staffId,
              staffStatus: 102,
              exitTime: this.exitAddForm.exitTime,
              platform: this.platform
            }
            data = await staffStaffStatus(postData)
          } else {
            const staffIds = []
            this.sectionList.map(item => { staffIds.push(item.staffId) })
            postData = {
              staffIds: staffIds,
              staffStatus: 102,
              exitTime: this.exitAddForm.exitTime,
              platform: this.platform
            }
            data = await staffBatchStaffStatus(postData)
          }
          if (data.code === 20000) {
            this.$message.success('操作成功')
            this.exitShow = false
            this.pageReset()
          }
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return
        }
      })
    },
    batchDeparture(val, row) { // 批量离场 | 进场
      if ((this.platform === 101 && row && row.staffStatus === 101) || (this.platform === 101 && val === 'batchDeparture')) { // 0524 需求杭州住建部 退场/批量退场 选择退场时间
        if (val === 'batchDeparture') {
          if (this.sectionList.length === 0) {
            this.$message({
              type: 'warning',
              message: '请选择要离场的人员!'
            })
            return
          }
        }
        this.exitAddForm.exitTime = ''
        this.exitRow = row
        this.exitShow = true
      } else {
        let title
        let staffStatus
        if (val === 'batchDeparture') {
          if (this.sectionList.length === 0) {
            this.$message({
              type: 'error',
              message: '请选择要离场的人员!'
            })
            return
          }
          title = '确定要批量离场吗？'
          staffStatus = 102
        }
        if (val === 'Departure' && row.staffStatus === 101) {
          title = row.name + '确定要离场吗？'
          staffStatus = 102
        }
        if (val === 'Departure' && row.staffStatus === 102) {
          title = row.name + '确定要进场吗？'
          staffStatus = 101
        }
        this.$confirm(title, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消'
        }).then(async() => {
          let data
          if (val === 'batchDeparture') {
            const staffIds = []
            this.sectionList.map(item => { staffIds.push(item.staffId) })
            const postData = {
              staffIds: staffIds,
              staffStatus: staffStatus,
              platform: this.platform
            }
            data = await staffBatchStaffStatus(postData)
          }
          if (val === 'Departure') {
            const postData = {
              staffId: row.staffId,
              staffStatus: staffStatus,
              platform: this.platform
            }
            data = await staffStaffStatus(postData)
          }
          if (data.code === 20000) {
            this.$message.success('操作成功')
            this.pageReset()
          }
        }).catch(() => { return })
      }
    },
    async saveDeploy() { // 保存调配
      this.$refs.deployForm.validate(async(valid) => {
        this.butDis = true
        if (valid) {
          let data
          if (this.deployTitle === '批量调配') {
            const staffIds = []
            this.sectionList.map(item => {
              staffIds.push(item.staffId)
            })
            const postData = {
              teamId: this.deployForm.dataId[1],
              staffIds: staffIds
            }
            data = await staffBatchAllocate(postData)
          }
          if (this.deployTitle.includes('调配') && this.deployTitle !== '批量调配') {
            const postData = {
              teamId: this.deployForm.dataId[1],
              staffId: this.deployRow.staffId
            }
            data = await staffAllocate(postData)
          }
          if (data.code === 20000) {
            this.$message.success('操作成功')
            this.deployShow = false
            this.pageReset()
          }
          this.butDis = false
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return
        }
      })
    },
    batchDeploy(val, row) { // 批量调配
      this.$fn.resetVal(this.deployForm)
      if (val === 'batchDeploy') {
        if (this.sectionList.length === 0) {
          this.$message({
            type: 'error',
            message: '请选择要调配的人员!'
          })
          return
        }
        this.deployTitle = '批量调配'
        this.deployNum = this.sectionList.length
      }
      if (val === 'Deploy') {
        this.deployTitle = row.name + '调配'
        this.deployNum = 1
        this.deployRow = row
      }
      this.deployForm.projectId = this.projectId || this.getProjectId
      this.deployProject('deploy')
      this.deployShow = true
    },
    // entranceManage(row) {
    //   this.deployTitle = '门禁卡管理'
    //   this.deployShow = true
    //   if (!row.code) { // 没有门禁卡
    //     this.entranceList = [{ code: '' }]
    //   } else {
    //     // this.entranceList = row.code
    //   }
    //   this.entranceRow = row
    // },
    saveEntrance() {
      this.$refs.entranceForm.validate(async(valid) => {
        this.butDis = true
        if (valid) {
          const code = []
          this.entranceList.map(item => { code.push(item.code) })
          const postData = {
            code: code,
            staffId: this.entranceRow.staffId,
            status: this.entranceRow.status
          }
          const data = await staffEntranceCard(postData)
          if (data.code === 20000) {
            this.successMess('操作成功')
          } else {
            this.butDis = false
          }
        } else {
          this.butDis = false
          this.$fn.messageHint()
          return
        }
      })
    },
    async detail(row, val) {
      const postData = {
        staffId: row.staffId
      }
      const data = await staffInfo(postData)
      if (data.code === 20000) {
        if (val === 'edit') {
          this.AddPersonName = 'person'
          this.personnelTitle = '编辑员工'
          this.$fn.setVal(this.personnelAddForm, data.data)
          this.editEmptyVerify = data.data // 0721 新增校验 编辑时当数据为空时可以编辑
          // if (data.data.editStatus === 101) { // 已经选了项目 调班组接口 排除--硬件录入的人员信息在录入后没有归属班组
          //   this.deployProject('add')
          // } // 0707  后端去掉这个字段
          this.deployProject('add')
          this.personnelAddForm.labourId = [this.personnelAddForm.labourId, this.personnelAddForm.teamId]
          this.personnelAddForm.idCardTime = [data.data.idCardStartTime || '', data.data.idCardEndTime || '']
          if (data.data.idCardEndTime === '长期') {
            this.chcekLongTerm()
          } else if (!data.data.idCardEndTime) { // 其他方式录入 没有截至日期
            this.LongTermTime = false
            this.personnelAddForm.idCardEndTime = ''
          }
          if (data.data.idCardPhoto && data.data.idCardPhoto.includes('.png')) { // 有身份证照片 关闭默认展示图
            this.idCardImgShow = false
            this.idCard_img = data.data.idCardPhoto
          } else {
            this.idCardImgShow = true
          }
          this.personnelAddForm.staffId = data.data.staffId
          // this.personnelAddForm.editStatus = data.data.editStatus
        }
        if (val === 'detail') {
          this.personnelTitle = '员工详情'
          this.personnelAddForm = data.data
          this.personnelAddForm.imagesList = data.data.images
        }
        if (this.personnelAddForm.images && this.personnelAddForm.images.length > 0) {
          const images = []
          this.personnelAddForm.images.map(item => {
            const obj = {}
            obj.url = item
            images.push(obj)
          })
          this.personnelAddForm.images = images
        } else {
          this.personnelAddForm.images = []
        }
        let contract = {}
        let certificate = {}
        if (Object.prototype.toString.call(data.data.contract) === '[object Object]') {
          contract = data.data.contract
          const contractTime = (data.data.contract.contractStartTime && data.data.contract.contractEndTime) ? [data.data.contract.contractStartTime, data.data.contract.contractEndTime] : []
          this.$set(contract, 'contractTime', contractTime)
        } else {
          const contractTime = (data.data.contractStartTime && data.data.contractEndTime) ? [data.data.contractStartTime, data.data.contractEndTime] : [] // 没有合同时间
          contract = {
            contractStatus: data.data.contractStatus || null,
            ContractStatusIntro: data.data.ContractStatusIntro || null,
            contractNumber: data.data.contractNumber || '',
            contractPeriodType: data.contractPeriodType || '',
            contractPeriodTypeIntro: data.data.contractPeriodTypeIntro || null,
            contractTime: contractTime,
            contractStartTime: data.data.contractStartTime || '',
            contractEndTime: data.data.contractEndTime || '',
            salaryMethod: data.data.salaryMethod || null,
            salaryMethodIntro: data.data.salaryMethodIntro || null,
            payDay: data.data.payDay || null,
            approvedStandard: data.data.approvedStandard || null
          }
        }
        if (Object.prototype.toString.call(data.data.certificate) === '[object Object]') {
          certificate = data.data.certificate
        } else {
          certificate = {
            skillLevel: data.data.skillLevel || null,
            skillLevelIntro: data.data.skillLevelIntro || null,
            skillCertificate: data.data.skillCertificate || null,
            skillCertificateIntro: data.data.skillCertificateIntro || null,
            certificateType: data.data.certificateType || '',
            certificateTypeIntro: data.data.certificateTypeIntro || '',
            certificateNo: data.data.certificateNo || '',
            certificateDate: data.data.certificateDate || '',
            certifyingSuthority: data.data.certifyingSuthority || '',
            certificateIndate: data.data.certificateIndate || '',
            certificatePath: data.data.certificatePath || ''
          }
        }
        this.personnelAddForm = {
          ...this.personnelAddForm,
          contract: contract,
          certificate: certificate
        }
      }
      // this.personnelAddForm.contract.contractTime = [this.personnelAddForm.contract.contractStartTime || '', this.personnelAddForm.contract.contractEndTime || '']
      this.personnelShow = true
    },
    del(id) {
      this.$confirm('确定删除该机构吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(() => {
        organizeDelete({
          organizeId: id
        }).then(res => {
          this.$message({
            type: 'success',
            message: '删除成功！'
          })
          this.search()
        })
      }).catch(() => { })
    },
    reset(formName) {
      this.$refs[formName].resetFields()
      this.personnelForm.teamId = ''
      this.search()
    },
    search() {
      this.$refs.table.pageNum = 1
      this.$refs.table.fetchData()
    },
    pageReset() {
      this.$refs.table.fetchData()
    }
  }
}
</script>
<style lang="scss" scoped>
@import "src/styles/variables.scss";
.personnel {
  ::v-deep .el-date-editor .el-range__close-icon {
    display: none;
  }
  .personnelImport {
    ::v-deep .record_item {
      .el-form-item__content {
        display: flex;
      }
      .el-upload-list {
        display: none;
      }
    }
    .tem_btn {
      margin-left: 10px;
    }
    .record_title {
      color: #000;
      font-size: 16px;
      margin: 0;
    }
    .record_hint {
      color: #ff0000;
    }
    .record_item {
      margin-top: 10px;
    }
  }
  ::v-deep .tabs_perbox {
    .el-tabs__item {
      z-index: 1000;
      text-align: center;
      padding: 0 20px;
    }
  }
  ::v-deep .infoNullTypes {
    .el-select__tags {
      max-width: 200px !important;
    }
  }
  .iconWarn {
    color: $btnDelete;
    font-size: 20px;
  }
  .iconSucc {
    color: $btnAccredit;
    font-size: 20px;
  }
  .iconWarn,
  .iconSucc {
    position: absolute;
    right: 2px;
    bottom: 0px;
  }
  .authStatus {
    color: #5fa2dd;
    cursor: pointer;
  }
  .colFaild {
    color: $btnDelete;
  }
  .colSucc {
    color: $transitMenuText;
  }
  .person-pic {
    width: 30px;
    height: auto;
  }
  .butPuls {
    width: 50px;
  }
  .img_inlineBlock {
    display: inline-block;
    height: 128px;
    position: relative;
    // padding: 0 10px
  }
  .idCard_box {
    background: #fff;
    margin: 20px auto;
    flex-direction: column;
    width: 102px;
    height: 126px;
    .availableImg {
      width: 40px;
      height: 40px;
    }
    .availableImg_hint {
      color: #c9ccd2;
      font-size: 12px;
    }
    .idCard_img {
      width: 102px;
      height: 126px;
    }
    .idCardPhoto {
      width: 100%;
      height: 100%;
    }
  }
  .mrlr20 {
    margin: 0 20px;
  }
  .mt0 {
    margin-top: 0;
  }
  .backFF {
    background: #fff;
  }
  .search_btn {
    color: #5fa2dd;
  }
  .backF4 {
    background: #ebeff4;
  }
  .border_dashed {
    border: 1px dashed #ebeff4;
  }
}
.personnelAddForm {
  ::v-deep .el-dialog__body {
    padding: 15px 15px 15px 10px;
  }
  ::v-deep .el-form-item__label {
    text-align: right;
    color: #818181;
  }
  ::v-deep .el-range-editor.el-input__inner {
    padding-right: 0;
  }
  .borBot {
    border-bottom: 1px solid #dbdbdb;
  }
  .personnelAddForm_title {
    margin: 0 0 20px 20px;
    font-size: 16px;
    font-family: PingFangSC-Medium, PingFang SC;
    color: #000;
    font-weight: 600;
  }
  .Add_content {
    color: #000;
    //  font-family: PingFangSC-Medium, PingFang SC;
  }
  .padd10 {
    padding: 5px 10px !important;
    background: #5fa2dd;
    color: #fff;
    &:hover {
      background: #8db8f5;
      border: 1px solid #8db8f5;
    }
  }
  .checkDate_but {
    background: #5fa2dd;

    color: #fff;
  }
}
.authoriBox {
  padding: 0 15px 10px 15px;
  .authoriBox_title {
    margin: 0px 0 10px 0px;
  }
  .authoriBox_images {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    .authoriPhotos {
      position: relative;
      margin-right: 10px;
      .image {
        width: 60px;
        display: block;
      }
    }
  }
}
::v-deep .accordOffSideForm {
  .accord_itemCenter .el-form-item__content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}
.qrOcde_hint {
  margin: 0;
}
.mt10 {
  margin-top: 10px;
}
.up-box-pic {
  width: 150px;
  height: 100px;
}
.shopcart {
  z-index: 10000 !important;
  position: fixed;
  top: 25px;
  right: 60px;
}

.reload_popover {
  padding: 10px;
  .popover_title {
    margin: 0;
  }
}
</style>
