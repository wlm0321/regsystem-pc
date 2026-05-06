<template>
  <div id="map-wrap-box">
    <div id="l-map " />
    <div id="r-result">
      <input
        id="suggestId"
        ref="suggest"
        v-model="address"
        type="text"
        size="20"
        value="百度"
        placeholder="请输入"
        @input="addressChange"
      ><i class="el-icon-search search-btn" @click="search" />
    </div>
    <div id="searchResultPanel" style="display: none" />
    <div id="baiduMap" class="baidu-map" />
  </div>
</template>
<script
  type="text/javascript"
  src="https://api.map.baidu.com/api?v=2.0&ak=emXOTyhzfDbvC2tMX9QbQ7mZlZLtGI7x"
></script>
<script>
/* eslint-disable no-undef*/
/* eslint-disable eqeqeq*/
// import BaiduMapJS from "@/components/MapComponents/baiduMap.js";
export default {
  props: {
    position: {
      type: Object,
      default: function () {
        return {};
      },
    },
  },
  data() {
    return {
      BMap: null,
      BGeo: null,
      BMk: null,
      address: "",
      center: "",
      currentPosition: {},
      currentPoint: null,
      currentPositionChecked: false,
      visible: true,
      positionForm: {
        address: "",
        name: "",
        longitude: "", // 经度
        latitude: "", // 维度
      },
      positionFormRules: {
        address: { required: true, message: "请输入地址" },
        name: { required: true, message: " " },
      },
      isCustom: false,
    };
  },
   mounted() {
    this.$nextTick(async () => {
      await this.loadBaiduMap();
      this.baiduMap();
    });
  },
  methods: {
     loadBaiduMap() {
      if (typeof BMap !== "undefined") {
        return Promise.resolve();
      }
      return new Promise((resolve, reject) => {
        window.initBMap = () => {
          resolve();
        };
        const script = document.createElement("script");
        script.src =
          "https://api.map.baidu.com/api?v=2.0&ak=emXOTyhzfDbvC2tMX9QbQ7mZlZLtGI7x&callback=initBMap";
        script.onerror = reject;
        document.head.appendChild(script);
      });
    },
    addressChange(val) {
      this.positionForm.address = this.$fn.deepClone(this.address);
      this.$emit("update:position", this.positionForm);
    },
    baiduMap() {
      console.log(BMap);
      const _this = this;
      _this.BMap = new BMap.Map("baiduMap");

      _this.BMap.enableScrollWheelZoom(true);
      _this.BMap.addEventListener("click", function (e) {
        _this.position.latitude = e.point.lat;
        _this.position.longitude = e.point.lng;

        _this.BMap.clearOverlays(); // 清除地图上所有覆盖物
        _this.BMap.addOverlay(new BMap.Marker(e.point));
      });
      var top_right_navigation = new BMap.NavigationControl({
        anchor: BMAP_ANCHOR_TOP_RIGHT,
        type: BMAP_NAVIGATION_CONTROL_SMALL,
      }); // 右上角，仅包含平移和缩放按钮

      // 添加控件和比例尺
      function add_control() {
        _this.BMap.addControl(top_right_navigation);
      }
      add_control();

      // 逆地址解析
      this.BGeo = new BMap.Geocoder();
      // 搜索提示
      var ac = new BMap.Autocomplete({
        input: "suggestId",
        location: _this.BMap,
      }); // 建立一个自动完成的对象
      ac.addEventListener("onhighlight", function (e) {
        // 鼠标放在下拉列表上的事件
        var str = "";
        var _value = e.fromitem.value;
        var value = "";
        if (e.fromitem.index > -1) {
          value =
            _value.province +
            _value.city +
            _value.district +
            _value.street +
            _value.business;
        }
        str =
          "FromItem<br />index = " +
          e.fromitem.index +
          "<br />value = " +
          value;

        value = "";
        if (e.toitem.index > -1) {
          _value = e.toitem.value;
          value =
            _value.province +
            _value.city +
            _value.district +
            _value.street +
            _value.business;
        }
        str +=
          "<br />ToItem<br />index = " +
          e.toitem.index +
          "<br />value = " +
          value;
        G("searchResultPanel").innerHTML = str;
      });

      function G(id) {
        return document.getElementById(id);
      }

      var myValue = null;
      ac.addEventListener("onconfirm", function (e) {
        // 鼠标点击下拉列表后的事件
        var _value = e.item.value;
        myValue =
          _value.province +
          _value.city +
          _value.district +
          _value.street +
          _value.business;
        _this.positionForm.name =
          _value.business ||
          _value.province + _value.city + _value.district + _value.street;
        _this.positionForm.address =
          _value.province +
          _value.city +
          _value.district +
          _value.street +
          _value.business;
        _this.address = _this.$fn.deepClone(_this.positionForm.address);
        G("searchResultPanel").innerHTML =
          "onconfirm<br />index = " +
          e.item.index +
          "<br />myValue = " +
          myValue;
        setPlace();
      });
      function setPlace() {
        _this.currentPositionChecked = false;
        _this.BMap.clearOverlays(); // 清除地图上所有覆盖物
        function myFun() {
          var pp = local.getResults().getPoi(0).point; // 获取第一个智能搜索的结果
          _this.BMap.centerAndZoom(pp, 18);
          _this.BMap.addOverlay(new BMap.Marker(pp)); // 添加标注
          // _this.center.lng = _this.$fn.deepClone(pp.lng)
          // _this.center.lat = _this.$fn.deepClone(pp.lat)
          _this.positionForm.longitude = _this.$fn.deepClone(pp.lng);
          _this.positionForm.latitude = _this.$fn.deepClone(pp.lat);
          // _this.changeTogcj02(_this.center.lng, _this.center.lat)
          _this.$emit("update:position", _this.positionForm);
        }
        var local = new BMap.LocalSearch(_this.BMap, {
          // 智能搜索
          onSearchComplete: myFun,
        });
        local.search(myValue);
      }

      var point;

      if (this.position.address) {
        this.address = this.$fn.deepClone(this.position.address);
        this.positionForm.address = this.$fn.deepClone(this.position.address);
        ac.setInputValue(this.address);
      }
      if (this.position.longitude) {
        this.positionForm.longitude = this.$fn.deepClone(
          this.position.longitude
        );
        this.positionForm.latitude = this.$fn.deepClone(this.position.latitude);
        point = new BMap.Point(this.position.longitude, this.position.latitude);
        var marker = new BMap.Marker(point); // 创建标注
        this.BMap.addOverlay(marker); // 将标注添加到地图中
      } else {
        point = new BMap.Point(120.21937542, 30.25924446);
        var geolocation = new BMap.Geolocation();
        geolocation.getCurrentPosition(
          function (r) {
            if (this.getStatus() == BMAP_STATUS_SUCCESS) {
              _this.BMk = new BMap.Marker(r.point);
              // _this.BMap.addOverlay(_this.BMk)
              _this.BMap.panTo(r.point);
              _this.currentPoint = r.point;
              _this.center = { lng: r.longitude, lat: r.latitude };
              _this.currentPosition.name =
                r.address.province +
                r.address.city +
                r.address.district +
                r.address.street;
              _this.currentPosition.address =
                r.address.province +
                r.address.city +
                r.address.district +
                r.address.street;
            } else {
              return false;
            }
          },
          { enableHighAccuracy: false }
        );
      }
      this.BMap.centerAndZoom(point, 18);
    },
    search() {
      const _this = this;
      this.currentPositionChecked = false;
      // 将地址解析结果显示在地图上,并调整地图视野
      this.BGeo.getPoint(_this.address, function (point) {
        if (point) {
          _this.BMap.clearOverlays(); // 清除地图上所有覆盖物
          _this.BMap.centerAndZoom(point, 18);
          _this.BMap.addOverlay(new BMap.Marker(point));
          _this.center.lng = point.lng;
          _this.center.lat = point.lat;
          _this.positionForm.name = _this.address;
          _this.positionForm.address = _this.address;
          _this.positionForm.longitude = point.lng;
          _this.positionForm.latitude = point.lat;
          _this.$emit("update:position", _this.positionForm);
        } else {
          _this.$message.error("您选择地址没有解析到结果!");
        }
      });
    },
    changeCurrent(checked) {
      if (checked) {
        this.positionForm = this.$fn.deepClone(this.currentPosition);
        // this.changeTogcj02(this.center.lng, this.center.lat)
        this.$emit("update:position", this.positionForm);
        this.BMap.addOverlay(this.BMk);
        this.BMap.panTo(this.currentPoint);
      } else {
        this.positionForm.name = "";
        this.positionForm.address = "";
        this.positionForm.longitude = "";
        this.positionForm.latitude = "";
      }
    },
    validateForm() {
      let validator = false;
      this.$refs.positionForm.validate((valid) => {
        if (valid) {
          validator = true;
        } else {
          validator = false;
        }
      });
      return validator;
    },
    resetMap() {
      this.center = {};
      this.address = "";
      this.positionForm.address = "";
      this.positionForm.name = "";
      this.positionForm.longitude = "";
      this.positionForm.latitude = "";
      this.currentPositionChecked = false;
      this.BMap.addOverlay(this.BMk);
      this.BMap.panTo(this.currentPoint);
    },
  },
};
</script>
<style lang="scss" type="text/scss">
.tangram-suggestion-main {
  // max-height: 400px;
  overflow: scroll;
  z-index: 999999 !important;
}
</style>
<style lang="scss" scoped type="text/scss">
#map-wrap-box {
  position: relative;
  height: 400px;
}
#r-result {
  position: absolute;
  top: 20px;
  left: 20px;
  border-radius: 4px;
  border: 1px solid #d1d1d1;
  width: 372px;
  height: 30px;
  z-index: 2;
  background: #fff;
}
#suggestId {
  border: none;
  width: 340px;
  height: 28px;
  text-indent: 1em;
  vertical-align: middle;
  outline: none;
  background: transparent;
  &::-webkit-input-placeholder {
    color: #cccccc;
  }
}
.search-btn {
  display: inline-block;
  // width: 30px;
  // height: 29px;
  // background: url("../../image/icon/search.png") center center no-repeat;
  // background-size: 16px 16px;
  vertical-align: middle;
  font-size: 14px;
  cursor: pointer;
}
.baidu-map {
  width: 100%;
  height: 100%;
}
</style>
