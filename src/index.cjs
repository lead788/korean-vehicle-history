'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestVehicleHistory: { path: "/rest/req_vehicle_history", method: "POST" },
	getVehicleHistory: { path: "/rest/get_vehicle_history", method: "POST" },
	requestVehicleRegisterDoc: { path: "/rest/req_vehicle_register_doc", method: "POST" },
	getVehicleRegisterDoc: { path: "/rest/get_vehicle_register_doc", method: "POST" },
};

/** 차량 이력 조회 인증 요청 */
function requestVehicleHistory(input, options) {
	return request(OPS.requestVehicleHistory, input, options);
}

/** 차량 이력 결과 조회 */
function getVehicleHistory(input, options) {
	return request(OPS.getVehicleHistory, input, options);
}

/** 자동차등록원부 조회 요청 */
function requestVehicleRegisterDoc(input, options) {
	return request(OPS.requestVehicleRegisterDoc, input, options);
}

/** 자동차등록원부 결과 조회 */
function getVehicleRegisterDoc(input, options) {
	return request(OPS.getVehicleRegisterDoc, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForVehicleHistory(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getVehicleHistory({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForVehicleRegisterDoc(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getVehicleRegisterDoc({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestVehicleHistory: bind(requestVehicleHistory),
		getVehicleHistory: bind(getVehicleHistory),
		requestVehicleRegisterDoc: bind(requestVehicleRegisterDoc),
		getVehicleRegisterDoc: bind(getVehicleRegisterDoc),
		waitForVehicleHistory: function (id, options) { return waitForVehicleHistory(id, Object.assign({}, base, options)); },
		waitForVehicleRegisterDoc: function (id, options) { return waitForVehicleRegisterDoc(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestVehicleHistory;
module.exports.default = requestVehicleHistory;
Object.assign(module.exports, { requestVehicleHistory, getVehicleHistory, requestVehicleRegisterDoc, getVehicleRegisterDoc, waitForVehicleHistory, waitForVehicleRegisterDoc, createClient, ApickError });
