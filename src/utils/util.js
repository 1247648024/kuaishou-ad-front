import {Loading} from "element-ui";

export const showLoading = (vue, text) => {
  if (!vue.loadingInstance) {
    vue.loadingInstance = Loading.service({fullscreen: true});
  }
  vue.loadingInstance.setText(text)
}

export const closeLoading = (vue) => {
  if (vue.loadingInstance) {
    vue.loadingInstance.close();
  }
}
