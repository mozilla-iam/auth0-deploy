module.exports = {
  load: () => {
    const appsYaml = `
apps:
- application:
    # no group or user access defined
    authorized_groups: []
    authorized_users: []
    client_id: client00000000000000000000000001
- application:
    # everyone allowed
    authorized_groups:
    - everyone
    authorized_users: []
    client_id: client00000000000000000000000002
- application:
    # fakegroup1 allowed
    authorized_groups:
    - fakegroup1
    - fakegroup2
    authorized_users: []
    client_id: client00000000000000000000000003
- application:
    # no groups, only users joe and jane allowed
    authorized_groups: []
    authorized_users:
    - joe@mozilla.com
    - jane@mozilla.com
    client_id: client00000000000000000000000004
- application:
    # allow everyone; AAL is set to LOW
    AAL: LOW
    authorized_groups:
    - everyone
    authorized_users: []
    client_id: client00000000000000000000000005
- application:
    # allow everyone; AAL is set to MEDIUM
    AAL: MEDIUM
    authorized_groups:
    - everyone
    authorized_users: []
    client_id: client00000000000000000000000006
- application:
    # allow everyone; AAL is set to HIGH
    AAL: HIGH
    authorized_groups:
    - everyone
    authorized_users: []
    client_id: client00000000000000000000000007
- application:
    # allow everyone; AAL is set to MAXIMUM
    AAL: MAXIMUM
    authorized_groups:
    - everyone
    authorized_users: []
    client_id: client00000000000000000000000008
- application:
    # Tile-only
    authorized_groups:
    - everyone
    - team_moco
    - team_mofo
    authorized_users: []
- application:
    AAL: LOW
    authorized_groups:
    - restricted_group_1
    authorized_users: []
    client_id: client00000000000000000000000009
- application:
    AAL: MEDIUM
    authorized_groups:
    - restricted_group_2
    authorized_users: []
    client_id: client00000000000000000000000009
- application:
    # step_up by group
    authorized_groups:
    - fakegroup1
    - fakegroup2
    authorized_users: []
    client_id: client00000000000000000000000010
    step_up:
      matching_users: []
      matching_groups:
      - fakegroup2
      required_indicator: WEBAUTHN
- application:
    # step_up by user
    authorized_groups:
    - everyone
    authorized_users: []
    client_id: client00000000000000000000000011
    step_up:
      matching_users:
      - joe@mozilla.com
      matching_groups: []
      required_indicator: ROAMAUTH
- application:
    # disjoint step-up by group
    authorized_groups:
    - fakegroup1
    authorized_users: []
    client_id: client00000000000000000000000012
    step_up:
      matching_users: []
      matching_groups:
      - fakegroup2
      required_indicator: ROAMAUTH
- application:
    AAL: MEDIUM
    authorized_groups:
    - restricted_group_1
    - restricted_group_2
    - restricted_group_3
    - restricted_group_5
    - restricted_group_10
    authorized_users: []
    client_id: client00000000000000000000000013
`;
    return appsYaml;
  },
};
